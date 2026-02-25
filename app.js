/* ── app.js — HMV Soluciones VCard CEO ── */

/* Compartir */
function compartir() {
    const opts = document.getElementById('shareOptions');
    opts.style.display = opts.style.display === 'flex' ? 'none' : 'flex';
}

function compartirEnRedSocial(red) {
    const url = encodeURIComponent(window.location.href);
    const txt = encodeURIComponent('Conecta con Jesus Alberto Hernández Plata, CSO de HMV Soluciones');
    const urls = {
        facebook:  `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        linkedin:  `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        whatsapp:  `https://api.whatsapp.com/send?text=${txt}%20${url}`,
        twitter:   `https://twitter.com/intent/tweet?text=${txt}&url=${url}`,
        pinterest: `https://pinterest.com/pin/create/button/?url=${url}&description=${txt}`,
    };
    if (urls[red]) window.open(urls[red], '_blank');
    return false;
}

function compartirPorCorreo() {
    const url = window.location.href;
    window.location.href =
        `mailto:?subject=Tarjeta de Contacto — CSO HMV Soluciones` +
        `&body=Hola, te comparto la tarjeta digital de Jesus Alberto Hernández Plata, CSO de HMV Soluciones:%0A${url}`;
    return false;
}

/* QR */
let qrGenerado = false;
function mostrarQR() {
    const el = document.getElementById('qrcode');
    const visible = el.style.display === 'flex' || el.style.display === 'block';
    if (!visible) {
        if (!qrGenerado) {
            new QRCode(el, {
                text: window.location.href,
                width: 200,
                height: 200,
                colorDark:  '#c9e27e',
                colorLight: '#0a0a0a',
                correctLevel: QRCode.CorrectLevel.H
            });
            qrGenerado = true;
        }
        el.style.display = 'flex';
    } else {
        el.style.display = 'none';
    }
}

/* Guardar Contacto */
function guardarContacto() {
    const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'FN:Jesus Alberto Hernández Plata',
        'N:Hernández Plata;Jesus Alberto;;;',
        'TITLE:C S O',
        'ORG:HMV Soluciones',
        'TEL;TYPE=CELL,VOICE:4421265644',
        'EMAIL;TYPE=WORK:alberto.plata@hmvsoluciones.com',
        'EMAIL;TYPE=WORK:hmv.soluciones@gmail.com',
        'URL:https://hmvsoluciones.com',
        'ADR;TYPE=WORK:;;CDMX;Michoacán;;Mexico',
        'X-SOCIALPROFILE;type=linkedin:https://www.linkedin.com/company/hmv-soluciones/',
        'END:VCARD'
    ].join('\n');

    const blob = new Blob([vcard], { type: 'text/vcard' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'Jesus_Alberto_Hernandez_CSO_HMV.vcf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
}