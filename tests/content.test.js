import { describe, it, expect } from 'vitest';

// =====================================================================
// SETUP: Mocks das APIs do Navegador para o ambiente Node.js / Vitest
// =====================================================================
globalThis.BUILD_INFO = 'Test Env';

if (typeof globalThis.document === 'undefined') {
  globalThis.document = { addEventListener: () => {} };
}
if (typeof globalThis.window === 'undefined') {
  globalThis.window = globalThis;
}

class MockDataTransfer {
  constructor() {
    this._data = {};
    this.items = {
      _files: [],
      add: (file) => this.items._files.push(file),
    };
  }
  setData(type, val) {
    this._data[type] = val;
  }
  getData(type) {
    return this._data[type];
  }
}
globalThis.DataTransfer = MockDataTransfer;

class MockClipboardEvent {
  constructor(type, init) {
    this.type = type;
    this.clipboardData = init.clipboardData;
    this.bubbles = init.bubbles;
    this.cancelable = init.cancelable;
  }
}
globalThis.ClipboardEvent = MockClipboardEvent;

class MockFile {
  constructor(parts, name) {
    this.name = name;
  }
}
globalThis.File = MockFile;

// =====================================================================
// TESTES
// =====================================================================
await import('../src/converter.js');
await import('../src/content.js');
const createPesttoPasteEvent = globalThis.createPesttoPasteEvent;
const handlePaste = globalThis.handlePaste;

describe('createPesttoPasteEvent', () => {
  it('deve sobrescrever apenas o text/plain e preservar o text/html', () => {
    const mockOriginalClipboard = {
      items: [
        { kind: 'string', type: 'text/plain', getAsFile: () => null },
        { kind: 'string', type: 'text/html', getAsFile: () => null },
      ],
      getData: (type) =>
        type === 'text/plain' ? 'markdown puro' : '<p>html puro</p>',
    };

    const event = createPesttoPasteEvent(
      mockOriginalClipboard,
      '*texto convertido*'
    );

    expect(event.isPesttoEvent).toBe(true);
    expect(event.clipboardData.getData('text/plain')).toBe(
      '*texto convertido*'
    );
    expect(event.clipboardData.getData('text/html')).toBe('<p>html puro</p>');
  });

  it('deve preservar arquivos (imagens) copiados simultaneamente com o texto', () => {
    const fakeFile = new globalThis.File([''], 'imagem.png');
    const mockOriginalClipboard = {
      items: [{ kind: 'file', type: 'image/png', getAsFile: () => fakeFile }],
      getData: () => null,
    };

    const event = createPesttoPasteEvent(mockOriginalClipboard, 'novo texto');

    expect(event.clipboardData.items._files).toContain(fakeFile);
  });

  it('deve converter o text/plain e preservar itens do tipo file simultaneamente em colagem mista', () => {
    const fakeFile = new globalThis.File([''], 'imagem_mista.png');
    const mockOriginalClipboard = {
      items: [
        { kind: 'string', type: 'text/plain', getAsFile: () => null },
        { kind: 'file', type: 'image/png', getAsFile: () => fakeFile },
      ],
      getData: (type) => (type === 'text/plain' ? '**texto misto**' : null),
    };

    const event = createPesttoPasteEvent(
      mockOriginalClipboard,
      '*texto misto*'
    );

    expect(event.clipboardData.getData('text/plain')).toBe('*texto misto*');
    expect(event.clipboardData.items._files).toContain(fakeFile);
  });

  it('deve produzir eventos independentes em colagens sequenciais', () => {
    const makeClipboard = (plainText) => ({
      items: [{ kind: 'string', type: 'text/plain', getAsFile: () => null }],
      getData: (type) => (type === 'text/plain' ? plainText : null),
    });

    const event1 = createPesttoPasteEvent(
      makeClipboard('entrada 1'),
      '*negrito*'
    );
    const event2 = createPesttoPasteEvent(
      makeClipboard('entrada 2'),
      '_itálico_'
    );

    expect(event1.isPesttoEvent).toBe(true);
    expect(event2.isPesttoEvent).toBe(true);
    expect(event1.clipboardData.getData('text/plain')).toBe('*negrito*');
    expect(event2.clipboardData.getData('text/plain')).toBe('_itálico_');
  });
});

describe('handlePaste (interceptação segura e passthrough)', () => {
  it('deve interceptar colagem de itens mistos (arquivo + texto markdown) e disparar evento preservando o arquivo e convertendo o texto', () => {
    let dispatchedEvent = null;
    let prevented = false;

    const fakeFile = new globalThis.File([''], 'anexo.png');
    const fakeClipboard = {
      types: ['text/plain', 'Files'],
      items: [
        { kind: 'string', type: 'text/plain', getAsFile: () => null },
        { kind: 'file', type: 'image/png', getAsFile: () => fakeFile },
      ],
      getData: (type) => (type === 'text/plain' ? '**legenda foto**' : null),
    };

    const fakeEvent = {
      isPesttoEvent: false,
      target: {
        tagName: 'INPUT',
        isContentEditable: true,
        closest: () => null,
        dispatchEvent: (evt) => {
          dispatchedEvent = evt;
        },
      },
      clipboardData: fakeClipboard,
      preventDefault: () => {
        prevented = true;
      },
      stopPropagation: () => {},
      stopImmediatePropagation: () => {},
    };

    handlePaste(fakeEvent);

    expect(prevented).toBe(true);
    expect(dispatchedEvent).not.toBeNull();
    expect(dispatchedEvent.isPesttoEvent).toBe(true);
    expect(dispatchedEvent.clipboardData.getData('text/plain')).toBe(
      '*legenda foto*'
    );
    expect(dispatchedEvent.clipboardData.items._files).toContain(fakeFile);
  });

  it('não deve interceptar colagem se o alvo estiver dentro da barra lateral (#side)', () => {
    let prevented = false;
    let dispatched = false;

    const fakeEvent = {
      isPesttoEvent: false,
      target: {
        tagName: 'INPUT',
        isContentEditable: true,
        closest: (selector) => selector === '#side',
        dispatchEvent: () => {
          dispatched = true;
        },
      },
      clipboardData: {
        types: ['text/plain'],
        getData: () => '**negrito no side**',
      },
      preventDefault: () => {
        prevented = true;
      },
    };

    handlePaste(fakeEvent);

    expect(prevented).toBe(false);
    expect(dispatched).toBe(false);
  });

  it('não deve interceptar colagem em elementos não editáveis (como bolha de mensagem da conversa)', () => {
    let prevented = false;
    let dispatched = false;

    const fakeEvent = {
      isPesttoEvent: false,
      target: {
        tagName: 'DIV',
        isContentEditable: false,
        closest: () => null,
        dispatchEvent: () => {
          dispatched = true;
        },
      },
      clipboardData: {
        types: ['text/plain'],
        getData: () => '**texto markdown em div**',
      },
      preventDefault: () => {
        prevented = true;
      },
    };

    handlePaste(fakeEvent);

    expect(prevented).toBe(false);
    expect(dispatched).toBe(false);
  });

  it('não deve interceptar colagem de cópia interna do WhatsApp (application/whatsapp)', () => {
    let prevented = false;
    let dispatched = false;

    const fakeEvent = {
      isPesttoEvent: false,
      target: {
        tagName: 'INPUT',
        isContentEditable: true,
        closest: () => null,
        dispatchEvent: () => {
          dispatched = true;
        },
      },
      clipboardData: {
        types: ['text/plain', 'application/whatsapp'],
        getData: () => '*texto nativo whatsapp*',
      },
      preventDefault: () => {
        prevented = true;
      },
    };

    handlePaste(fakeEvent);

    expect(prevented).toBe(false);
    expect(dispatched).toBe(false);
  });
});
