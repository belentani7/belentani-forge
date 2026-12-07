/* BELENTANI OS — plantillas ofimáticas (currículum, documento, cartas) */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  }
  const nl2br = (s) => esc(s).replaceAll('\n', '<br />');

  const TEMPLATES = [
    {
      id: 'cv',
      name: 'Currículum',
      desc: 'Con foto, perfil, experiencia y aptitudes.',
      theme: '#2563eb',
      fields: [
        { key: 'photo', label: 'Foto (URL)', value: '' },
        { key: 'name', label: 'Nombre completo', value: 'Ana Martínez' },
        { key: 'role', label: 'Puesto', value: 'Técnica de diseño' },
        { key: 'email', label: 'Email', value: 'ana@correo.com' },
        { key: 'phone', label: 'Teléfono', value: '+34 600 000 000' },
        { key: 'city', label: 'Ciudad', value: 'Barcelona' },
        { key: 'profile', label: 'Perfil', value: 'Profesional con 3 años de experiencia en diseño y desarrollo web.', type: 'textarea' },
        { key: 'exp', label: 'Experiencia', value: '2023 — Actualidad · Diseñadora en Estudio Norte\n2021 — 2023 · Prácticas en Agencia Sur', type: 'textarea' },
        { key: 'edu', label: 'Educación', value: 'Grado en Diseño · 2021', type: 'textarea' },
        { key: 'skills', label: 'Aptitudes', value: 'HTML, CSS, Figma, trabajo en equipo', type: 'textarea' }
      ],
      render: (d) => `
        <div class="row">
          ${d.photo ? `<img class="photo" src="${esc(d.photo)}" alt="Foto" />` : '<div class="photo" aria-hidden="true"></div>'}
          <div>
            <h1>${esc(d.name)}</h1>
            <p class="accent">${esc(d.role)}</p>
            <p class="contact">${esc(d.email)} · ${esc(d.phone)} · ${esc(d.city)}</p>
          </div>
        </div>
        <h2>Perfil</h2><p>${nl2br(d.profile)}</p>
        <h2>Experiencia</h2><p>${nl2br(d.exp)}</p>
        <h2>Educación</h2><p>${nl2br(d.edu)}</p>
        <h2>Aptitudes</h2><p>${nl2br(d.skills)}</p>`
    },
    {
      id: 'doc',
      name: 'Documento',
      desc: 'Título, entradilla y cuerpo libre.',
      theme: '#0f766e',
      fields: [
        { key: 'title', label: 'Título', value: 'Informe de prácticas' },
        { key: 'sub', label: 'Subtítulo', value: 'Resumen de lo aprendido' },
        { key: 'body', label: 'Cuerpo', value: 'Durante las prácticas he aprendido a trabajar en equipo y a resolver problemas reales.', type: 'textarea' }
      ],
      render: (d) => `
        <h1>${esc(d.title)}</h1>
        <p class="muted">${esc(d.sub)}</p>
        <p>${nl2br(d.body)}</p>`
    },
    {
      id: 'letter',
      name: 'Carta',
      desc: 'Remitente, destinatario y cuerpo.',
      theme: '#b45309',
      fields: [
        { key: 'from', label: 'Remitente', value: 'Ana Martínez\nBarcelona' },
        { key: 'to', label: 'Destinatario', value: 'Sr. Director\nEmpresa Norte' },
        { key: 'date', label: 'Fecha', value: '6 de diciembre de 2026' },
        { key: 'body', label: 'Cuerpo', value: 'Estimado señor director:\n\nMe dirijo a usted para solicitar información sobre sus cursos.', type: 'textarea' },
        { key: 'sign', label: 'Firma', value: 'Ana Martínez' }
      ],
      render: (d) => `
        <p>${nl2br(d.from)}</p>
        <p style="margin-top:18px">${nl2br(d.to)}</p>
        <p class="muted">${esc(d.date)}</p>
        <p style="margin-top:18px">${nl2br(d.body)}</p>
        <p style="margin-top:28px">${esc(d.sign)}</p>`
    },
    {
      id: 'cover',
      name: 'Carta de presentación',
      desc: 'Para acompañar tu candidatura.',
      theme: '#7c3aed',
      fields: [
        { key: 'name', label: 'Tu nombre', value: 'Ana Martínez' },
        { key: 'company', label: 'Empresa', value: 'Empresa Norte' },
        { key: 'role', label: 'Puesto', value: 'Técnica de diseño' },
        { key: 'body', label: 'Cuerpo', value: 'Me alegra presentar mi candidatura al puesto de Técnica de diseño. Mi experiencia y motivación encajan con su equipo.', type: 'textarea' }
      ],
      render: (d) => `
        <h1>${esc(d.name)}</h1>
        <p class="muted">${esc(d.company)} · ${esc(d.role)}</p>
        <p style="margin-top:18px">${nl2br(d.body)}</p>
        <p style="margin-top:28px">Atentamente,<br /><strong>${esc(d.name)}</strong></p>`
    }
  ];

  window.BELENTANI_TEMPLATES = TEMPLATES;
})();