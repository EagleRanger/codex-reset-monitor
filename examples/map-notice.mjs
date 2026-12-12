// Offline projection only. No network, dispatch, or account configuration.
export function mapNotice(candidate,recipient,serial){
  const values=[candidate?.key,candidate?.label,candidate?.url,recipient,serial];
  if(values.some(x=>typeof x!=='string'||!x.trim()||/[\r\n]/.test(x)))throw Error('Incomplete mapping');
  const url=new URL(candidate.url);
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||candidate.url!==candidate.url.trim())throw Error('HTTPS source required');
  return {id:candidate.key,message:candidate.label+' '+candidate.url,recipient,serial};
}
