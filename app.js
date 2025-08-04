// app.js

// --- Referencias a Elementos del DOM ---
const patientForm = document.getElementById('patient-form');
const surveyForm = document.getElementById('survey-form');
const patientFormContainer = document.getElementById('patient-form-container');
const surveyContainer = document.getElementById('survey-container');
const thankYouMessage = document.getElementById('thank-you-message');
const resetButton = document.getElementById('reset-button');

// Elementos de la lógica de Administrador
const appHeader = document.getElementById('app-header');
const adminLoginModal = document.getElementById('admin-login-modal');
const adminLoginForm = document.getElementById('admin-login-form');
const closeAdminModal = document.getElementById('close-admin-modal');
const adminView = document.getElementById('admin-view');
const patientView = document.getElementById('patient-view');
const logoutButton = document.getElementById('logout-button');
const adminError = document.getElementById('admin-error');
let logoClickCount = 0;
let logoClickTimer;

// Elementos de la lógica de Modales
const habeasDataModal = document.getElementById('habeas-data-modal');
const openHabeasModalBtn = document.getElementById('open-habeas-modal');
const closeHabeasModalBtn = document.getElementById('close-habeas-modal');

// --- Funciones Auxiliares ---

/**
 * Muestra una alerta/notificación personalizada en la esquina de la pantalla.
 * @param {string} message - El mensaje a mostrar.
 * @param {string} type - El tipo de alerta ('success' o 'error').
 */
const showAlert = (message, type = 'success') => {
    const alertContainer = document.getElementById('alert-container');
    const alertTypeClass = type === 'error' ? 'alert-error' : 'alert-success';
    const alert = document.createElement('div');
    alert.className = `alert ${alertTypeClass}`;
    alert.textContent = message;
    alertContainer.appendChild(alert);
    setTimeout(() => {
        alert.remove();
    }, 4000);
};

// --- Manejadores de Eventos de Formularios ---

// Manejador del envío del formulario de pacientes
patientForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = {
        nombres: patientForm.nombres.value,
        apellidos: patientForm.apellidos.value,
        tipoDocumento: patientForm.tipoDocumento.value,
        numeroDocumento: patientForm.numeroDocumento.value,
        celular: patientForm.celular.value,
        email: patientForm.email.value,
        habitacion: patientForm.habitacion.value || 'N/A',
        servicio: patientForm.servicio.value,
        timestamp: new Date().toISOString(),
    };
    
    // Simula el guardado de datos mostrando un mensaje en la consola.
    console.log("Datos de paciente a guardar:", formData);

    showAlert('Datos de paciente guardados con éxito.');
    patientFormContainer.classList.add('hidden');
    surveyContainer.classList.remove('hidden');
});

// Manejador del envío del formulario de encuesta
surveyForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const surveyData = {
        q1_amabilidad: document.querySelector('input[name="q1"]:checked')?.value || 'No respondido',
        q2_tiempo_espera: document.querySelector('input[name="q2"]:checked')?.value || 'No respondido',
        q3_limpieza: document.querySelector('input[name="q3"]:checked')?.value || 'No respondido',
        q4_informacion_clara: document.querySelector('input[name="q4"]:checked')?.value || 'No respondido',
        q5_seguridad_confianza: document.querySelector('input[name="q5"]:checked')?.value || 'No respondido',
        q6_recomendacion: surveyForm.q6.value,
        sugerencia: surveyForm.sugerencia.value || 'Sin sugerencia',
        timestamp: new Date().toISOString(),
    };

    // Simula el guardado de datos mostrando un mensaje en la consola.
    console.log("Datos de la encuesta a guardar:", surveyData);
    
    showAlert('Encuesta enviada. ¡Gracias por su opinión!');
    surveyContainer.classList.add('hidden');
    thankYouMessage.classList.remove('hidden');
});

// Resetear la vista completa para un nuevo paciente
resetButton.addEventListener('click', () => {
    patientForm.reset();
    surveyForm.reset();
    thankYouMessage.classList.add('hidden');
    patientFormContainer.classList.remove('hidden');
});

// --- Lógica del Panel de Administrador ---

// Abrir modal de admin con 5 clics en el logo
appHeader.addEventListener('click', () => {
    logoClickCount++;
    clearTimeout(logoClickTimer);
    logoClickTimer = setTimeout(() => {
        logoClickCount = 0;
    }, 1500);

    if (logoClickCount === 5) {
        logoClickCount = 0;
        adminLoginModal.classList.remove('hidden');
        setTimeout(() => adminLoginModal.querySelector('div').classList.remove('scale-95', 'opacity-0'), 10);
    }
});

// Función para cerrar el modal de login de admin
const closeAdminLoginModal = () => {
    adminLoginModal.querySelector('div').classList.add('scale-95', 'opacity-0');
    setTimeout(() => adminLoginModal.classList.add('hidden'), 300);
    adminError.classList.add('hidden');
    adminLoginForm.reset();
};
closeAdminModal.addEventListener('click', closeAdminLoginModal);

// Manejador del login de admin
adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = adminLoginForm['admin-user'].value;
    const pass = adminLoginForm['admin-pass'].value;
    if (user === 'adminDuarte' && pass === 'Clinica2025*') {
        patientView.classList.add('hidden');
        adminView.classList.remove('hidden');
        closeAdminLoginModal();
        showAlert('Sesión de administrador iniciada.');
    } else {
        adminError.classList.remove('hidden');
    }
});

// Manejador del logout de admin
logoutButton.addEventListener('click', () => {
    adminView.classList.add('hidden');
    patientView.classList.remove('hidden');
    resetButton.click();
    showAlert('Sesión cerrada.');
});

// --- Lógica para Generar PDFs (Simulación) ---

// Se obtiene la función jsPDF del objeto window donde se cargó la librería
const { jsPDF } = window.jspdf;

/**
 * Descarga datos de una colección de Firestore como un archivo PDF.
 * Esta versión simula los datos.
 */
const downloadPDF = async (fileName, headers, title, isSurvey) => {
    const doc = new jsPDF();
    
    // Datos de ejemplo para la simulación
    let data;
    if (isSurvey) {
        data = [
            ['2025-08-04T10:00:00.000Z', 'Excelente', 'Si', 'Sí', 'Sí', '10', 'Todo muy bien'],
            ['2025-08-04T11:30:00.000Z', 'Bueno', 'No', 'No', 'Sí', '7', 'Mejorar el tiempo de espera'],
        ];
    } else {
        data = [
            ['2025-08-04T09:00:00.000Z', 'Juan', 'Perez', 'Cédula', '12345678', '3001112233', 'juan@mail.com', 'Consulta General'],
            ['2025-08-04T10:15:00.000Z', 'Maria', 'Gomez', 'Pasaporte', '87654321', '3019998877', 'maria@mail.com', 'Pediatría'],
        ];
    }

    doc.text(title, 14, 16);
    doc.autoTable({
        head: [headers.map(h => h.title)],
        body: data,
        startY: 20,
        theme: 'grid',
        headStyles: { fillColor: [3, 105, 161] },
    });

    doc.save(`${fileName}_${new Date().toLocaleDateString('es-CO')}.pdf`);
    showAlert(`Archivo ${fileName}.pdf generado con datos de ejemplo.`);
};

// Evento para el botón de descargar registros de pacientes
document.getElementById('download-patients-pdf').addEventListener('click', () => {
    const headers = [
        { title: 'Fecha de Registro', dataKey: 'timestamp' },
        { title: 'Nombres', dataKey: 'nombres' },
        { title: 'Apellidos', dataKey: 'apellidos' },
        { title: 'Tipo Doc.', dataKey: 'tipoDocumento' },
        { title: 'No. Documento', dataKey: 'numeroDocumento' },
        { title: 'Celular', dataKey: 'celular' },
        { title: 'Email', dataKey: 'email' },
        { title: 'Servicio', dataKey: 'servicio' },
    ];
    downloadPDF('Registros_Pacientes', headers, 'Registros de Pacientes (Ejemplo) - Clínica Medical Duarte', false);
});

// Evento para el botón de descargar encuestas
document.getElementById('download-surveys-pdf').addEventListener('click', () => {
    const headers = [
        { title: 'Fecha', dataKey: 'timestamp' },
        { title: 'Amabilidad', dataKey: 'q1_amabilidad' },
        { title: 'Espera', dataKey: 'q2_tiempo_espera' },
        { title: 'Limpieza', dataKey: 'q3_limpieza' },
        { title: 'Info. Clara', dataKey: 'q4_informacion_clara' },
        { title: 'Confianza', dataKey: 'q5_seguridad_confianza' },
        { title: 'Recomienda (1-10)', dataKey: 'q6_recomendacion' },
        { title: 'Sugerencia', dataKey: 'sugerencia' },
    ];
    downloadPDF('Encuestas_Satisfaccion', headers, 'Encuestas de Satisfacción (Ejemplo) - Clínica Medical Duarte', true);
});

// --- Lógica del Modal de Habeas Data ---

// Abrir el modal
openHabeasModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    habeasDataModal.classList.remove('hidden');
    setTimeout(() => habeasDataModal.querySelector('div').classList.remove('scale-95', 'opacity-0'), 10);
});

// Cerrar el modal
closeHabeasModalBtn.addEventListener('click', () => {
    habeasDataModal.querySelector('div').classList.add('scale-95', 'opacity-0');
    setTimeout(() => habeasDataModal.classList.add('hidden'), 300);
});