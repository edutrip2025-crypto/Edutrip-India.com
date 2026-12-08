(() => {
  'use strict';
  const form = document.querySelector('#registration');
  const config = window.CHENNAI_REGISTRATION || {};
  const status = document.querySelector('#status');
  const button = document.querySelector('#submit-button');
  const uploads = window.CHENNAI_UPLOAD;
  const i18n = window.REGISTRATION_I18N;
  const message = source => i18n ? i18n.message(status,source) : (status.textContent = source);
  const validity = (input,source) => i18n ? i18n.validity(input,source) : input.setCustomValidity(source);
  const errorMessage = error => i18n ? i18n.errorMessage(error) : error.message;
  if (!uploads || !window.crypto?.getRandomValues || !window.fetch || !window.FormData || !window.AbortController) {
    button.disabled = true;
    document.querySelector('#setup-notice').hidden = false;
    form.querySelectorAll('fieldset').forEach(fieldset => { fieldset.disabled = true; });
    status.className = 'error'; message('Registration could not start. Please refresh or use an up-to-date browser. For assistance, call 7989054712.');
    return;
  }
  const fileCache = uploads.createFileCache();
  const requestId = uploads.requestId();
  function reportFailure(error) {
    // Never include field values, file names, file contents or raw exception messages.
    const diagnostic = {request_id:requestId, code:error.code || 'UPLOAD_UNKNOWN', status:error.status || 0};
    try { fetch('/api/registration-diagnostics', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(diagnostic), keepalive:true}).catch(() => {}); }
    catch { /* Diagnostics must never prevent the participant from retrying. */ }
  }
  function prepareFile(input, label, code) {
    const file = input.files[0];
    fileCache.read(file, label, code).catch(error => {
      if (input.files[0] !== file) return;
      validity(input,errorMessage(error));
      status.className = 'error'; message(errorMessage(error));
      reportFailure(error);
    });
  }
  const today = new Date();
  const localDate = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
  form.elements.date_of_birth.max = localDate;
  function conditional(id, active) {
    const wrap = document.getElementById(id); wrap.hidden = !active;
    wrap.querySelectorAll('input,textarea').forEach(input => { input.disabled = !active; input.required = active; });
  }
  form.elements.role.addEventListener('change', () => {
    conditional('role-other-wrap', form.elements.role.value === 'Other');
  });
  form.elements.whatsapp_different.addEventListener('change', () => {
    const different = form.elements.whatsapp_different.checked;
    conditional('whatsapp-wrap', different);
    if (!different) form.elements.whatsapp_phone.value = '';
  });
  form.elements.medical_declaration.addEventListener('change', () => {
    conditional('medical-wrap', form.elements.medical_declaration.value === 'Yes');
    document.querySelector('#medical-private').hidden = form.elements.medical_declaration.value !== 'Discuss privately';
  });
  let previewUrl;
  const photo = document.querySelector('#photo');
  photo.addEventListener('change', () => {
    validity(photo,'');
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const preview = document.querySelector('#photo-preview'); preview.hidden = true;
    const file = photo.files[0]; if (!file) return;
    if (!['','application/octet-stream','image/jpeg','image/png'].includes(file.type) || file.size < 20 || file.size > 2 * 1024 * 1024) {
      validity(photo,'Choose a JPG or PNG photograph up to 2 MB.'); photo.reportValidity(); return;
    }
    prepareFile(photo, 'your photograph', 'FILE_PHOTO');
    try { previewUrl = URL.createObjectURL(file); preview.src = previewUrl; preview.hidden = false; }
    catch { /* The preview is optional; the upload still uses the cached file. */ }
  });
  const aadhaar = document.querySelector('#aadhaar-card');
  aadhaar.addEventListener('change', () => {
    validity(aadhaar,'');
    const file = aadhaar.files[0]; if (!file) return;
    if (!['','application/octet-stream','application/pdf','image/jpeg','image/png'].includes(file.type) || file.size < 20 || file.size > 5 * 1024 * 1024) {
      validity(aadhaar,'Choose a PDF, JPG or PNG masked Aadhaar copy up to 5 MB.'); aadhaar.reportValidity(); return;
    }
    prepareFile(aadhaar, 'your masked Aadhaar copy', 'FILE_AADHAAR');
  });
  if (!config.endpoint || !config.publicKey) {
    document.querySelector('#setup-notice').hidden = false;
    button.disabled = true;
    form.querySelectorAll('fieldset').forEach(fieldset => { fieldset.disabled = true; });
  }
  // Retain the same request ID for safe retry after a network interruption; no personal data is persisted locally.
  let submitting = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting) return;
    if (!form.reportValidity()) return;
    submitting = true; button.disabled = true; status.className = ''; message('Submitting your registration…');
    try {
      message('Preparing your files…');
      const selectedPhoto = photo.files[0], selectedAadhaar = aadhaar.files[0];
      const payload = new FormData(form); payload.append('request_id', requestId);
      const [photoCopy, aadhaarCopy] = await Promise.all([
        fileCache.read(selectedPhoto, 'your photograph', 'FILE_PHOTO'),
        fileCache.read(selectedAadhaar, 'your masked Aadhaar copy', 'FILE_AADHAAR')
      ]);
      // Replace browser/provider-backed Files with the stable in-memory copies.
      payload.set('photo', photoCopy, selectedPhoto.name);
      payload.set('aadhaar_card', aadhaarCopy, selectedAadhaar.name);
      message('Uploading your registration. Please keep this page open…');
      const result = await uploads.submit({endpoint:config.endpoint, publicKey:config.publicKey, payload,
        onRetry:() => { message('Connection interrupted. Retrying your registration safely…'); }
      });
      document.querySelector('#reference').textContent = result.reference;
      form.hidden = true; const success = document.querySelector('#success'); success.hidden = false;
      // A browser focus/scroll limitation must never turn a confirmed save into an upload error.
      try { success.focus(); success.scrollIntoView({behavior:'smooth'}); } catch { /* Confirmation remains visible. */ }
      form.reset(); if (previewUrl) URL.revokeObjectURL(previewUrl);
    } catch (error) {
      reportFailure(error);
      status.className = 'error'; message(errorMessage(error));
      const support = `${error.code || 'UPLOAD_UNKNOWN'} / ${requestId.slice(0,8)}.`;
      if (i18n) i18n.message(status,errorMessage(error),support);
      else status.textContent = `${error.message} Support code: ${support}`;
      button.disabled = false;
      try { status.focus(); } catch { /* The visible error and retry button remain available. */ }
    } finally { submitting = false; }
  });
  if (config.endpoint && config.publicKey) { button.disabled = false; message(''); }
})();
