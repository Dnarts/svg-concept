
// Optional in-process integration. The HTML guest never receives a provider,
// an API key or a callable object. Only the two Obsidian plugins share this API.
function installHtmlIllustrator(owner) {
  const workspace = owner.app.workspace;
  const api = Object.freeze({
    version: 1,
    async render(text) {
      if (owner.stopped || typeof text !== 'string' || !text.trim() || text.length > 16000)
        throw Error('Invalid selection');
      const { provider, size, webpSize } = owner.settings;
      const { model, secret } = owner.settings[provider];
      const key = secret && owner.app.secretStorage.getSecret(secret)?.trim();
      if (!key) {
        new le.Notice('Draw SVG Concept · Выберите API-ключ для ' + Ie[provider] + ' в настройках.');
        throw Error('No key');
      }
      const progress = new le.Notice('Draw SVG Concept · Создаю иллюстрацию…', 0);
      try {
        const variation = svgVariation(text);
        const raw = await Vr({provider, model, key, prompt: svgPromptText(owner.settings)}, variation.input);
        if (owner.stopped) throw Error('Disabled');
        const {bytes, svg} = await tn(raw, webpSize, owner.inspectRaster);
        if (owner.stopped) throw Error('Disabled');
        variation.remember(svg);
        return {bytes, size};
      } catch (err) {
        if (!owner.stopped) new le.Notice('Draw SVG Concept · ' +
          (err instanceof V ? err.message : 'Не удалось создать иллюстрацию.'));
        throw Error('Generation failed');
      } finally {
        progress.hide();
      }
    }
  });
  owner.registerEvent(workspace.on('svg-concept:html-api-v1', receive => {
    if (!owner.stopped && typeof receive === 'function') receive(api);
  }));
  workspace.trigger('svg-concept:availability');
}
