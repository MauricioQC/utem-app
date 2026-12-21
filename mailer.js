const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
	service: 'gmail', 
	auth: {
		user: process.env.MAIL_USER,
		pass: process.env.MAIL_PASS
	}
});

const sendMail = async (to, subject, text, destinatario, form) => {
	await transporter.sendMail({
		from: `"UTEM App" <${process.env.MAIL_USER}>`,
		to,
		subject,
		text,
		html: `
			<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px; background-color: #f9f9f9;">
				<h2 style="color:rgb(14, 109, 7);">Solicitud solucionada</h2>
				<p>Hola <strong>${destinatario.nombre}</strong>,</p>
				<p><strong>${form.para}</strong> ha marcado la siguiente solicitud como <span style="color: green;"><strong>solucionada</strong></span> el <strong>${form.fechafin}</strong>:</p>

				<table style="margin-top: 15px; border-collapse: collapse;">
					<tr>
						<td style="padding: 5px 10px;"><strong>Nombre:</strong></td>
						<td style="padding: 5px 10px;">${form.nombre}</td>
					</tr>
					<tr>
						<td style="padding: 5px 10px;"><strong>ID:</strong></td>
						<td style="padding: 5px 10px;">${form.cortid}</td>
					</tr>
					<tr>
						<td style="padding: 5px 10px; vertical-align: top;"><strong>Descripción:</strong></td>
						<td style="padding: 5px 10px;">${form.desc}</td>
					</tr>
				</table>

				<p style="margin-top: 20px;">Gracias por usar nuestra plataforma.</p>
				<hr style="margin-top: 30px;">
				<p style="font-size: 12px; color: #777;">Este es un mensaje automático enviado por UTEM App.</p>
			</div>
		`
	});
};


const sendMaildelet = async (to, subject, text, destinatario, form) => {
	await transporter.sendMail({
		from: `"UTEM App" <${process.env.MAIL_USER}>`,
		to,
		subject,
		text,
		html: `
			<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px; background-color: #f9f9f9;">
				<h2 style="color:rgb(240, 20, 5);">Solicitud Eliminada</h2>
				<p>Hola <strong>${destinatario.nombre}</strong>,</p>
				<p><strong>${form.de}</strong> ha <span style="color: red;"><strong>Eliminado</strong></span> la siguiente solicitud el <strong>${form.fechafin}</strong>:</p>

				<table style="margin-top: 15px; border-collapse: collapse;">
					<tr>
						<td style="padding: 5px 10px;"><strong>Nombre:</strong></td>
						<td style="padding: 5px 10px;">${form.nombre}</td>
					</tr>
					<tr>
						<td style="padding: 5px 10px;"><strong>ID:</strong></td>
						<td style="padding: 5px 10px;">${form.cortid}</td>
					</tr>
					<tr>
						<td style="padding: 5px 10px; vertical-align: top;"><strong>Descripción:</strong></td>
						<td style="padding: 5px 10px;">${form.desc}</td>
					</tr>
				</table>

				<p style="margin-top: 20px;">Gracias por usar nuestra plataforma.</p>
				<hr style="margin-top: 30px;">
				<p style="font-size: 12px; color: #777;">Este es un mensaje automático enviado por UTEM App.</p>
			</div>
		`
	});
};


const sendMailnuevo = async (to, subject, text, destinatario, nuevoFormulario) => {
	await transporter.sendMail({
		from: `"UTEM App" <${process.env.MAIL_USER}>`,
		to,
		subject,
		text,
		html: `
			<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px; background-color: #f9f9f9;">
				<h2 style="color:rgb(0, 86, 156);">Solicitud Nueva</h2>
				<p>Hola <strong>${destinatario.nombre}</strong>,</p>
				<p><strong>${nuevoFormulario.de}</strong> ha creado la siguiente solicitud para ti el <strong>${nuevoFormulario.fecha}</strong>:</p>

				<table style="margin-top: 15px; border-collapse: collapse;">
					<tr>
						<td style="padding: 5px 10px;"><strong>Nombre:</strong></td>
						<td style="padding: 5px 10px;">${nuevoFormulario.nombre}</td>
					</tr>
					<tr>
						<td style="padding: 5px 10px;"><strong>ID:</strong></td>
						<td style="padding: 5px 10px;">${nuevoFormulario.cortid}</td>
					</tr>
					<tr>
						<td style="padding: 5px 10px; vertical-align: top;"><strong>Descripción:</strong></td>
						<td style="padding: 5px 10px;">${nuevoFormulario.desc}</td>
					</tr>
				</table>

				<p style="margin-top: 20px;">Gracias por usar nuestra plataforma.</p>
				<hr style="margin-top: 30px;">
				<p style="font-size: 12px; color: #777;">Este es un mensaje automático enviado por UTEM App.</p>
			</div>
		`
	});
};






module.exports = {
	sendMail,
	sendMaildelet,
	sendMailnuevo
};