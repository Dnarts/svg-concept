var Nn=pi.configure(mi),kt=De.StateEffect.define();
function cursorHead(selection, fallback, length) {
  const head=selection?.main?.head;
  return Number.isInteger(head)&&head>=0&&head<=length ? head : Math.min(length,Math.max(0,fallback));
}
var rt=De.StateField.define({
  create:()=>null,
  update(previous,tr){
    for(const effect of tr.effects)if(effect.is(kt))return effect.value;
    if(!previous)return null;
    const mapped=tr.changes.mapPos(previous.pos,1);
    const pos=cursorHead(tr.newSelection,mapped,tr.newDoc.length);
    return pos===previous.pos?previous:{id:previous.id,pos};
  }
});
function _n(r){if(!/^\uFEFF?---[ \t]*$/.test(r.line(1).text))return 0;for(let e=2;e<=r.lines;e++){let t=r.line(e);if(/^(?:---|\.\.\.)[ \t]*$/.test(t.text))return t.to+1}return 0}function bi(r,e){let t=_n(r);if(e<t)throw new V("Select text outside YAML properties.");let n=Nn.parse(r.sliceString(t)).topNode.childAfter(e-t);if(!n||n.from>e-t)throw new V("Could not find the start of the paragraph.");if(["CodeBlock","FencedCode","HTMLBlock","CommentBlock"].includes(n.name))throw new V("Select plain text outside code and HTML blocks.");return r.lineAt(t+n.from).from}function ki(view){
  const state=view.state;
  if(state.readOnly||state.field(rt,false)===undefined)throw new V("Open a Markdown note in editing mode.");
  if(state.selection.ranges.length!==1)throw new V("Select one continuous passage.");
  const range=state.selection.main, raw=state.doc.sliceString(range.from,range.to),text=raw.trim();
  if(!text)throw new V("Select a word or passage first.");
  if(text.length>16000)throw new V("Select up to 16,000 characters.");
  bi(state.doc,range.from+raw.length-raw.trimStart().length);
  const id=Symbol(),pos=cursorHead(state.selection,range.from,state.doc.length);
  view.dispatch({effects:kt.of({id,pos})});
  function locate(){
    const s=view.state, tracked=s.field(rt,false);
    if(tracked?.id!==id||s.readOnly)throw new V("The original editor is unavailable. Insertion canceled.");
    return s.doc.lineAt(cursorHead(s.selection,tracked.pos,s.doc.length)).from;
  }
  return {text,locate,insert(embed){
    const from=locate(),s=view.state,doc=s.doc;
    if(from<_n(doc))throw new V("Cannot insert an image in YAML properties.");
    const insert=(from>0&&doc.lineAt(from-1).text.trim()?"\n":"")+embed+"\n\n";
    const changes=s.changes({from,insert});
    const selection=s.selection?.main?s.selection:De.EditorSelection.cursor(s.field(rt).pos);
    view.dispatch({changes,selection:selection.map(changes,1),effects:kt.of(null),
        annotations:[yi.isolateHistory.of("full"),De.Transaction.userEvent.of("input.svg-concept")]});
    if(view.state.doc.sliceString(from,from+insert.length)!==insert)throw new V("The editor rejected the insertion.");
  },clear(){if(view.state.field(rt,false)?.id===id)view.dispatch({effects:kt.of(null)})}};
}
