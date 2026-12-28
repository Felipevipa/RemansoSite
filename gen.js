// Writes the pages, so the header and footer are the same in all of them: node gen.js
const fs = require('fs');
const MAIL = 'felipevipa710@gmail.com', DATE = ['December 28, 2026', '28 de diciembre de 2026'];
const page = (title, desc, nav, main) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="icon.png">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="bar">
  <a class="brand" href="./"><img src="icon.png" alt="" width="32" height="32">Remanso</a>
  <nav>${nav}</nav>
</header>

${main}

<footer><a href="privacy.html">Privacy / Privacidad</a> · <a href="terms.html">Terms / Términos</a> · <a href="mailto:${MAIL}">Contact / Contacto</a></footer>
</body>
</html>
`;
const legal = (en, es) => `<main>
${[['en', en, 'Last updated: ' + DATE[0]], ['es', es, 'Última actualización: ' + DATE[1]]].map(([l, a, d]) => `<article id="${l}" lang="${l}">
  <h1>${a.h1}</h1>
  <p class="muted">${d}</p>
${a.body.map(([h, ...ps]) => (h ? `  <h2>${h}</h2>\n` : '') + ps.map(p => Array.isArray(p) ? `  <ul>\n${p.map(i => `    <li>${i}</li>`).join('\n')}\n  </ul>` : p.startsWith('!') ? `  <p class="callout">${p.slice(1)}</p>` : `  <p>${p}</p>`).join('\n')).join('\n')}
</article>`).join('\n')}
</main>`;
const mail = `<a href="mailto:${MAIL}">${MAIL}</a>`;
const langs = '<a href="#en">English</a> · <a href="#es">Español</a>';

fs.writeFileSync('index.html', page('Remanso: Money Planner', 'See whether your money will last: accounts, plan and projected balance. Works offline, with no account and no ads.',
'<a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a>', `<main class="hero">
  <img src="icon.png" alt="Remanso icon" width="120" height="120" class="hero-icon">
  <h1>Remanso</h1>
  <p class="lead">Will your money last?</p>
  <p>Write down what you have, what you will receive and what you will pay. Remanso shows your balance ahead, day by day, and compares your plan with what you really spend. It has no internet access, no account and no ads: your data stays on your phone.</p>
  <p lang="es" class="lead">¿Te alcanza el dinero?</p>
  <p lang="es">Anota lo que tienes, lo que vas a recibir y lo que vas a pagar. Remanso te muestra tu saldo futuro, día a día, y compara tu plan con lo que de verdad gastas. No tiene acceso a internet, ni registro, ni anuncios: tus datos se quedan en tu teléfono.</p>
  <p class="soon">Coming soon to Google Play · Muy pronto en Google Play</p>
</main>`));

fs.writeFileSync('privacy.html', page('Remanso: Privacy Policy', 'Privacy policy for Remanso, a money planner. Remanso does not collect any personal data.', langs, legal({
h1: 'Privacy Policy', body: [
['', 'Remanso is a personal money planner. This policy explains what happens to your information when you use it.'],
['Summary', '!Remanso does <strong>not</strong> collect, transmit, sell or share any personal information. The app has no internet access. What you write stays on your phone unless you make a copy yourself.'],
['Information stored on your phone', ['Your accounts, movements, categories, plan, debts and savings goals.', 'If you use them: tax figures, and the certificates you attach.', 'App preferences, such as your currency and reminders.'], 'It is kept in the private storage of the app. We (the developer) cannot see it.'],
['Backups', 'You decide whether to make them. Every backup is encrypted with a password that only you know: without it nobody can open the file, including us.', ['<strong>A file:</strong> you choose where to save it. If you choose a cloud service such as Google Drive, that service keeps the encrypted file under its own terms.', '<strong>Automatic backup:</strong> if you turn it on, the app saves an encrypted copy in the folder you choose.', '<strong>Google copy:</strong> if you also turn this on, Android may include that encrypted copy in the backup of your phone, in your own Google account. Nothing else from Remanso is included.']],
['Files you export', 'Reports (CSV and PDF) are <strong>not</strong> encrypted, so other apps can open them. Be careful where you save them and who you share them with.'],
['Information we collect', 'None. There are no user accounts, analytics, advertising or crash reports. Google Play may show us general, anonymous figures about installs and errors, under the terms of Google.'],
['Permissions', ['<strong>Notifications:</strong> only if you turn on reminders. They are created on your phone, and may show the names of the items you planned.', '<strong>Screen lock or fingerprint:</strong> to unlock the app. Android does the check; Remanso never receives your fingerprint, face or PIN.', '<strong>Start with the phone and vibrate:</strong> so that reminders still work after a restart.'], 'Remanso does not ask for your location, contacts, camera, microphone or access to all your files. It only opens the files and folders you choose.'],
['Deleting your data', 'You can delete items in the app. Uninstalling it, or clearing its storage in the settings of your phone, deletes everything it keeps. Backups and reports you saved elsewhere must be deleted there; the Google copy is managed in your Google account.'],
['Children', 'Remanso is meant for adults. It does not collect information from anyone, including children.'],
['Changes', 'If a future version needs to send any information, we will update this policy <strong>before</strong> releasing it, and explain what is sent and why.'],
['Contact', `Questions about this policy: ${mail}. If you write to us, we use your address and message only to answer you.`],
]}, {
h1: 'Política de privacidad', body: [
['', 'Remanso es una app para planear tu dinero. Esta política explica qué pasa con tu información cuando la usas.'],
['Resumen', '!Remanso <strong>no</strong> recopila, transmite, vende ni comparte información personal. La app no tiene acceso a internet. Lo que escribes se queda en tu teléfono, salvo que tú hagas una copia.'],
['Información guardada en tu teléfono', ['Tus cuentas, movimientos, categorías, plan, deudas y metas de ahorro.', 'Si los usas: cifras de impuestos y los certificados que adjuntes.', 'Preferencias de la app, como tu moneda y los recordatorios.'], 'Se guarda en el almacenamiento privado de la app. Nosotros (el desarrollador) no podemos verla.'],
['Respaldos', 'Tú decides si los haces. Todo respaldo va cifrado con una contraseña que solo tú conoces: sin ella nadie puede abrir el archivo, ni siquiera nosotros.', ['<strong>Un archivo:</strong> tú eliges dónde guardarlo. Si eliges un servicio en la nube, como Google Drive, ese servicio guarda el archivo cifrado según sus propias condiciones.', '<strong>Respaldo automático:</strong> si lo activas, la app guarda una copia cifrada en la carpeta que elijas.', '<strong>Copia de Google:</strong> si también la activas, Android puede incluir esa copia cifrada en la copia de seguridad de tu teléfono, en tu propia cuenta de Google. No se incluye nada más de Remanso.']],
['Archivos que exportas', 'Los informes (CSV y PDF) <strong>no</strong> van cifrados, para que otras apps puedan abrirlos. Cuida dónde los guardas y con quién los compartes.'],
['Información que recopilamos', 'Ninguna. No hay cuentas de usuario, analíticas, publicidad ni reportes de errores. Google Play puede mostrarnos cifras generales y anónimas sobre instalaciones y errores, según las condiciones de Google.'],
['Permisos', ['<strong>Notificaciones:</strong> solo si activas los recordatorios. Se crean en tu teléfono y pueden mostrar los nombres de lo que planeaste.', '<strong>Bloqueo de pantalla o huella:</strong> para desbloquear la app. Android hace la verificación; Remanso nunca recibe tu huella, tu rostro ni tu PIN.', '<strong>Iniciar con el teléfono y vibrar:</strong> para que los recordatorios sigan funcionando después de reiniciar.'], 'Remanso no pide tu ubicación, contactos, cámara, micrófono ni acceso a todos tus archivos. Solo abre los archivos y carpetas que tú eliges.'],
['Borrar tus datos', 'Puedes borrar elementos en la app. Desinstalarla, o borrar su almacenamiento en los ajustes del teléfono, elimina todo lo que guarda. Los respaldos e informes que hayas guardado en otro lugar se borran allí; la copia de Google se gestiona en tu cuenta de Google.'],
['Niños', 'Remanso está pensada para personas adultas. No recopila información de nadie, tampoco de niños.'],
['Cambios', 'Si una versión futura necesita enviar alguna información, actualizaremos esta política <strong>antes</strong> de publicarla y explicaremos qué se envía y por qué.'],
['Contacto', `Preguntas sobre esta política: ${mail}. Si nos escribes, usamos tu dirección y tu mensaje solo para responderte.`],
]})));

fs.writeFileSync('terms.html', page('Remanso: Terms of Use', 'Terms of use for Remanso, a money planner.', langs, legal({
h1: 'Terms of Use', body: [
['', 'These terms apply when you use Remanso (“the app”). By using it you accept them. If you do not agree, please do not use the app.'],
['In short', '!Remanso helps you organize and plan with the figures you write. It is not financial, tax or legal advice, and its projections are estimates. Your data is only on your phone, so keep a backup.'],
['What the app does', 'Remanso records accounts and movements, and projects your balance from what you plan. It is <strong>not</strong> a bank or a payment service: it does not connect to your accounts, and it does not hold, move, lend or invest money.'],
['Estimates, not promises', 'Projections, debt payoff dates and future years depend on what you write and on assumptions such as rates and increases. Real results can be different. Check the figures with your bank or lender before making important decisions.'],
['Tax report', 'The tax report, available for Colombia, gathers and totals your own figures as support material. It does not calculate your tax, file your return or replace an accountant. Rules and limits can change, and the app may take time to include the changes. Remanso is not connected to, or approved by, the DIAN or any other government body. You are responsible for what you declare. The official source is <a href="https://www.dian.gov.co/">dian.gov.co</a>.'],
['Your data and your backups', 'We do not have a copy of your data and cannot recover it. If you lose or reset your phone, uninstall the app or forget your backup password, your data may be lost for good. You are responsible for keeping backups, remembering the password and protecting the phone.'],
['Using the app', 'You may use Remanso for your personal or household finances. Please do not use it for anything illegal, or copy, sell or distribute modified versions of it, except where the law allows it. The name, the design and the code belong to the developer. What you write in the app is yours.'],
['Price', 'Remanso is free today. Paid features may be added later; you will always see the price before paying, and nothing is charged without your approval. Purchases would be handled by Google Play.'],
['Warranty and responsibility', 'We work to keep the app correct, but it is provided “as is”: we cannot promise that it will be free of errors or always available. As far as the law allows, we are not responsible for losses that come from decisions based on the app, from wrong figures or from lost data. Nothing here takes away rights that the law gives you as a consumer.'],
['Changes', 'We may update the app and these terms. The date at the top shows the latest version. If a change is important, we will also mention it in the app or in its Google Play notes.'],
['Law', 'These terms follow the laws of Colombia, without affecting the consumer protection rules of the country where you live.'],
['Contact', `Questions or problems: ${mail}`],
]}, {
h1: 'Términos de uso', body: [
['', 'Estos términos se aplican cuando usas Remanso (“la app”). Al usarla, los aceptas. Si no estás de acuerdo, por favor no uses la app.'],
['En pocas palabras', '!Remanso te ayuda a organizar y planear con las cifras que escribes. No es asesoría financiera, tributaria ni legal, y sus proyecciones son estimaciones. Tus datos solo están en tu teléfono: guarda un respaldo.'],
['Qué hace la app', 'Remanso registra cuentas y movimientos, y proyecta tu saldo a partir de lo que planeas. <strong>No</strong> es un banco ni un servicio de pagos: no se conecta a tus cuentas, y no guarda, mueve, presta ni invierte dinero.'],
['Estimaciones, no promesas', 'Las proyecciones, las fechas de fin de tus deudas y los años futuros dependen de lo que escribes y de supuestos como tasas y aumentos. El resultado real puede ser distinto. Confirma las cifras con tu banco o prestamista antes de tomar decisiones importantes.'],
['Informe de renta', 'El informe de renta, disponible para Colombia, reúne y suma tus propias cifras como material de apoyo. No calcula tu impuesto, no presenta tu declaración ni reemplaza a un contador. Las normas y los topes pueden cambiar, y la app puede tardar en incluir los cambios. Remanso no tiene relación con la DIAN ni con ninguna otra entidad del gobierno, ni cuenta con su aprobación. Tú respondes por lo que declaras. La fuente oficial es <a href="https://www.dian.gov.co/">dian.gov.co</a>.'],
['Tus datos y tus respaldos', 'No tenemos copia de tus datos y no podemos recuperarlos. Si pierdes o restableces tu teléfono, desinstalas la app u olvidas la contraseña de tu respaldo, tus datos pueden perderse para siempre. Tú eres responsable de guardar respaldos, recordar la contraseña y proteger el teléfono.'],
['Uso de la app', 'Puedes usar Remanso para tus finanzas personales o de tu hogar. Por favor no la uses para nada ilegal, ni copies, vendas o distribuyas versiones modificadas, salvo en lo que la ley permita. El nombre, el diseño y el código pertenecen al desarrollador. Lo que escribes en la app es tuyo.'],
['Precio', 'Hoy Remanso es gratis. Más adelante puede haber funciones de pago; siempre verás el precio antes de pagar, y no se cobra nada sin tu aprobación. Las compras se harían por Google Play.'],
['Garantía y responsabilidad', 'Trabajamos para que la app sea correcta, pero se ofrece “tal como está”: no podemos prometer que no tenga errores ni que esté siempre disponible. Hasta donde la ley lo permita, no respondemos por pérdidas que vengan de decisiones basadas en la app, de cifras equivocadas o de datos perdidos. Nada de esto te quita los derechos que la ley te da como consumidor.'],
['Cambios', 'Podemos actualizar la app y estos términos. La fecha de arriba indica la última versión. Si un cambio es importante, también lo diremos en la app o en sus notas de Google Play.'],
['Ley', 'Estos términos se rigen por las leyes de Colombia, sin afectar las normas de protección al consumidor del país donde vives.'],
['Contacto', `Preguntas o problemas: ${mail}`],
]})));
