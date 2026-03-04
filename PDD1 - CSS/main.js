// ==========================================
// 1. PRODUCTOS ABSTRACTOS (Interfaces)
// ==========================================
class AbstractInput {
    constructor(id, label) { this.id = id; this.label = label; }
    render() { throw new Error("Método render() debe ser implementado"); }
}

class AbstractButton {
    constructor(text, id) { this.text = text; this.id = id; }
    render() { throw new Error("Método render() debe ser implementado"); }
}

// ==========================================
// 2. PRODUCTOS CONCRETOS
// (En la práctica web real, cada familia podría tener HTML ligeramente distinto. 
// Aquí mantenemos la compatibilidad con Bootstrap, variando las fábricas)
// ==========================================
class StandardInput extends AbstractInput {
    render() {
        return `
            <div class="mb-3">
                <label for="${this.id}" class="form-label">${this.label}</label>
                <input id="${this.id}" type="text" class="form-control" placeholder="Ingresa ${this.label.toLowerCase()}...">
            </div>`;
    }
}

class StandardButton extends AbstractButton {
    render() {
        return `<button id="${this.id}" class="btn btn-primary mt-3 w-100">${this.text}</button>`;
    }
}

// ==========================================
// 3. FÁBRICA ABSTRACTA
// ==========================================
class FormUIFactory {
    createInput(id, label) { throw new Error("Debe implementarse"); }
    createButton(text, id) { throw new Error("Debe implementarse"); }
    applyTheme() { throw new Error("Debe implementarse"); }
}

// ==========================================
// 4. FÁBRICAS CONCRETAS (Las Familias)
// ==========================================
class NeobrutalismoFactory extends FormUIFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text, id) { return new StandardButton(text, id); }
    applyTheme() { loadThemeStyle('CSS/neobrutalismo.css'); }
}

class GlassmorphismFactory extends FormUIFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text, id) { return new StandardButton(text, id); }
    applyTheme() { loadThemeStyle('CSS/glassmorphism.css'); }
}

class DarktechFactory extends FormUIFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text, id) { return new StandardButton(text, id); }
    applyTheme() { loadThemeStyle('CSS/darktech.css'); }
}

class MinimalistFactory extends FormUIFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text, id) { return new StandardButton(text, id); }
    applyTheme() { loadThemeStyle('CSS/minimalista-style.css'); }
}

// Función auxiliar para inyectar o cambiar el archivo CSS en el <head>
function loadThemeStyle(cssPath) {
    let linkElement = document.getElementById('dynamic-theme');
    if (!linkElement) {
        linkElement = document.createElement('link');
        linkElement.id = 'dynamic-theme';
        linkElement.rel = 'stylesheet';
        document.head.appendChild(linkElement);
    }
    linkElement.href = cssPath;
}

// ==========================================
// 5. CLIENTE (Ejecución del Patrón)
// ==========================================
function renderForm(factory) {
    // 1. Aplicamos el tema de la familia seleccionada
    factory.applyTheme();

    // 2. Usamos la fábrica para crear los productos (inputs y botones)
    const inputName = factory.createInput('field-name', 'Nombre(s)');
    const inputLastName = factory.createInput('field-last-name', 'Apellidos');
    const inputEmail = factory.createInput('field-e-mail', 'Correo Electrónico');
    const btnSubmit = factory.createButton('Enviar Datos', 'btn-action-form');

    // 3. Renderizamos en el DOM
    const container = document.querySelector(".offset-3.col-6");
    container.innerHTML = `
        ${inputName.render()}
        ${inputLastName.render()}
        ${inputEmail.render()}
        ${btnSubmit.render()}
    `;
}

// ==========================================
// LÓGICA DE INICIO (DOM Content Loaded)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // Inyectamos botones en el título para probar las diferentes familias de Abstract Factory
    const titleRow = document.querySelector(".row.mb-5");
    titleRow.innerHTML += `
        <div class="col-12 mt-4 d-flex justify-content-center gap-2 flex-wrap">
            <button class="btn btn-outline-dark" id="btn-neo">Neobrutalismo</button>
            <button class="btn btn-outline-dark" id="btn-glass">Glassmorphism</button>
            <button class="btn btn-outline-dark" id="btn-dark">Darktech</button>
            <button class="btn btn-outline-dark" id="btn-mini">Minimalista</button>
        </div>
    `;

    // Asignamos los eventos a cada botón para instanciar su respectiva fábrica
    document.getElementById('btn-neo').addEventListener('click', () => renderForm(new NeobrutalismoFactory()));
    document.getElementById('btn-glass').addEventListener('click', () => renderForm(new GlassmorphismFactory()));
    document.getElementById('btn-dark').addEventListener('click', () => renderForm(new DarktechFactory()));
    document.getElementById('btn-mini').addEventListener('click', () => renderForm(new MinimalistFactory()));

    // Cargamos la familia Minimalista por defecto al iniciar
    renderForm(new MinimalistFactory());
});