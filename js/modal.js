// Formulario "Agendá una demo": el mismo modal en todas las páginas.
// Se inserta antes de que corra js/form.js, que le agrega el comportamiento.
document.body.insertAdjacentHTML('beforeend', `
<div class="modal" id="demoModal" hidden>
  <div class="modal-backdrop" data-close-demo></div>
  <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="demoTitle">
    <button type="button" class="modal-x" data-close-demo data-i18n-attr="aria-label:form.close" aria-label="Cerrar">✕</button>

    <div class="modal-body" id="demoFormView">
      <span class="eyebrow" data-i18n="form.eyebrow">Agendá una demo</span>
      <h2 id="demoTitle" data-i18n="form.title">Contanos qué <em>necesitás.</em></h2>
      <p class="modal-lead" data-i18n="form.lead">Completá tus datos y te contactamos para coordinar una charla de 15 minutos.</p>

      <form id="demoForm" novalidate>
        <div class="field-row">
          <label class="field">
            <span class="field-label" data-i18n="form.email">Email</span>
            <input type="email" name="email" autocomplete="email" required data-i18n-attr="placeholder:form.emailPh" placeholder="vos@tuempresa.com">
            <span class="field-error" data-error-for="email"></span>
          </label>
          <label class="field">
            <span class="field-label" data-i18n="form.phone">Teléfono</span>
            <input type="tel" name="phone" autocomplete="tel" inputmode="tel" required data-i18n-attr="placeholder:form.phonePh" placeholder="+54 9 11 1234 5678">
            <span class="field-error" data-error-for="phone"></span>
          </label>
        </div>
        <label class="field">
          <span class="field-label"><span data-i18n="form.company">Empresa</span> <small data-i18n="form.optional">opcional</small></span>
          <input type="text" name="company" autocomplete="organization" data-i18n-attr="placeholder:form.companyPh" placeholder="Nombre de tu empresa">
        </label>
        <label class="field">
          <span class="field-label" data-i18n="form.message">¿Qué te gustaría automatizar?</span>
          <textarea name="message" rows="4" maxlength="600" required data-i18n-attr="placeholder:form.messagePh" placeholder="Ej: recibimos consultas por WhatsApp y agendamos turnos a mano…"></textarea>
          <span class="field-foot"><span class="field-error" data-error-for="message"></span><span class="counter" id="msgCounter">0/600</span></span>
        </label>
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">

        <div class="form-error" id="formError" role="alert"></div>
        <button type="submit" class="btn btn-primary btn-block btn-lg" id="demoSubmit"><span data-i18n="form.submit">Enviar solicitud</span> <span class="arr">→</span></button>
        <p class="privacy" data-i18n="form.privacy">Usamos tus datos solo para responder tu consulta.</p>
      </form>
    </div>

    <div class="modal-body success" id="demoSuccess" hidden>
      <div class="check" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="m15 27 7 7 15-16"/></svg></div>
      <h2 data-i18n="form.okTitle">¡Gracias! Recibimos tu solicitud.</h2>
      <p class="modal-lead" data-i18n="form.okText">Te vamos a contactar a la brevedad para coordinar la demo.</p>
      <p class="demo-note" id="demoNote" hidden data-i18n="form.demoNote">Modo demo: el formulario todavía no envía datos.</p>
      <button type="button" class="btn btn-ghost" data-close-demo><span data-i18n="form.okClose">Volver al sitio</span></button>
    </div>
  </div>
</div>
`);
