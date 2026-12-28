// Lightweight syntax colours for the shared editor, with escaped user text.
const escape=value=>String(value).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const keywords={
  python:/^(?:import|from|as|def|class|return|if|elif|else|for|while|in|with|try|except|finally|raise|lambda|yield|break|continue|pass|and|or|not|is|True|False|None)$/,
  sql:/^(?:SELECT|FROM|WHERE|CREATE|TABLE|INSERT|INTO|VALUES|ORDER|BY|GROUP|HAVING|JOIN|ON|LEFT|RIGHT|INNER|OUTER|AS|DESC|ASC|LIMIT|UPDATE|DELETE|SET|DROP|BEGIN|COMMIT|INTEGER|TEXT|REAL|NULL|AND|OR|NOT|DISTINCT|WITH|UNION|EXCEPT|INTERSECT|PRAGMA|VIEW|PRIMARY|KEY|REFERENCES|ALTER|COUNT|AVG|SUM|MIN|MAX|CASE|WHEN|THEN|END)$/i,
  r:/^(?:if|else|for|while|repeat|function|in|next|break|TRUE|FALSE|NULL|NA|Inf|NaN)$/,
  stata:/^(?:clear|input|end|summarize|histogram|regress|twoway|scatter|lfit|tabstat|by|use|save|generate|replace|if|foreach|forvalues|display|list|sort|drop|keep|rename|set|local|global|do|log)$/i
};
export function highlighted(source,lang){
  const pattern=lang==="sql"
    ? /(--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*)/g
    : lang==="stata"
    ? /(^\s*\*[^\n]*|\/\/[^\n]*|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*)/gm
    : /(#.*$|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*)/gm;
  let html="",index=0;
  for(const match of source.matchAll(pattern)){
    const word=match[0];
    html+=escape(source.slice(index,match.index));
    const token=(lang==="stata"?/^\s*\*|^\/\//:/^(#|--|\/\*)/).test(word)?"comment":
      /^['"]/.test(word)?"str":/^\d/.test(word)?"num":keywords[lang]?.test(word)?"key":
      /^\s*\(/.test(source.slice(match.index+word.length))?"fn":"";
    html+=token?'<span class="tok-'+token+'">'+escape(word)+'</span>':escape(word);
    index=match.index+word.length;
  }
  return html+escape(source.slice(index))+"\n";
}
