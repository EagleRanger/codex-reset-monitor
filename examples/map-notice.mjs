// Offline projection only. Creates a value in memory only.
export function mapNotice(candidate,recipient,serial){
  const values=[candidate?.key,candidate?.label,candidate?.url,recipient,serial];
  if(values.some(x=>typeof x!=='string'||!x.trim()||x.length>512||/[\u0000-\u001f\u007f]/.test(x)))throw Error('Incomplete mapping');
  const url=new URL(candidate.url);
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||candidate.url!==candidate.url.trim())throw Error('HTTPS source required');
  const publicHost = ['openai.com','www.openai.com','help.openai.com','status.openai.com','example.org','x.com'];
  if (!publicHost.includes(url.hostname) || url.port || url.href!==candidate.url || /[?#]/.test(candidate.url)) throw Error('Use an unmodified public announcement link');
  return {id:candidate.key,message:candidate.label+' '+candidate.url,recipient,serial};
}
