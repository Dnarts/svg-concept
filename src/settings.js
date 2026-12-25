var oe=require("obsidian");var Ai=r=>Number.isInteger(r)&&r>=16&&r<=1024;function cr(r){function e(t){let i=r?.[t];return{secret:typeof i?.secret=="string"&&/^[a-z0-9-]+$/.test(i.secret)?i.secret:"",model:typeof i?.model=="string"&&nt(i.model)?i.model:Xe[t][0]}}return{provider:r?.provider==="openai"?"openai":"gemini",size:typeof r?.size=="number"&&Ai(r.size)?r.size:124,webpSize:Ai(r?.webpSize)?r.webpSize:256,openai:e("openai"),gemini:e("gemini"),...svgPromptConfig(r)}}var At=class extends oe.PluginSettingTab{constructor(t,i){super(t,i);this.owner=i}display(){let t=this.containerEl;t.empty();let i=this.owner.settings,n=i.provider,s=i[n],o=()=>this.owner.persist();new oe.Setting(t).setName("Provider").setDesc("The provider receives your selection, prompt, variation ID, strategy, viewpoint and, for repeat selections, the last available SVG from this session. API charges may apply.").addDropdown(c=>c.addOptions(Ie).setValue(n).onChange(u=>{i.provider=u==="gemini"?"gemini":"openai",o(),this.display()})),new oe.Setting(t).setName("API key · "+Ie[n]).setDesc("Choose an Obsidian secret or create one for this provider on this device.").addComponent(c=>new oe.SecretComponent(this.app,c).setValue(s.secret).onChange(u=>{s.secret=u??"",o()}));let l=!Xe[n].includes(s.model),a=new oe.Setting(t).setName("Model").setDesc("Availability depends on your key. You can enter a custom text model ID."),f=new oe.Setting(t).setName("Model ID"),h;f.addText(c=>{c.setPlaceholder(Xe[n][0]).setValue(l?s.model:""),h=c.inputEl,h.addEventListener("change",()=>{let u=h.value.trim();if(!nt(u)){new oe.Notice("Draw SVG Concept · Check the model ID."),h.value=s.model;return}s.model=u,o()})}),f.settingEl.toggle(l),a.addDropdown(c=>{for(let u of Xe[n])c.addOption(u,(u==="gemini-helium"?"Gemini Helium":"GPT-6.1 Terra")+" · "+svgEffort(n,u).toLowerCase());c.addOption("custom","Custom ID…").setValue(l?"custom":s.model).onChange(u=>{f.settingEl.toggle(u==="custom"),u==="custom"?(h.value=s.model,h.focus(),h.select()):(s.model=u,o())})});function sizeControl(key,label,desc){
 new oe.Setting(t).setName(label).setDesc(desc).addText(control=>{
   const field=control.inputEl;
   Object.assign(field,{type:"number",min:"16",max:"1024",step:"1"});
   field.setAttribute("aria-label",label);
   control.setValue(String(i[key]));
   field.addEventListener("change",()=>{
     const value=Number(field.value);
     if(!Ai(value)){field.value=String(i[key]);new oe.Notice("Draw SVG Concept · Enter a whole number from 16 to 1024.");return}
     i[key]=value;
     o();
   });
 });
}
sizeControl("size","Embed width (px)","Width in your note. Default is 124 px.");
sizeControl("webpSize","WebP size (px)","Side length of new square lossless WebP files, from 16 to 1024 px. Default is 256 px.");svgPromptSettings(t,this.owner)}};