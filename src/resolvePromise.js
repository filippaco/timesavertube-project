export default 
  function resolvePromise(prms, promiseState) {
  if (prms === null) { 
    return;
  }
    
  promiseState.promise = prms;
  promiseState.data = null;
  promiseState.error = null;

  const lastPromise = prms;

  function promiseFulfilledACB(data){
    if (promiseState.promise === lastPromise) {
        promiseState.data = data;
      }}
    
  function errorACB(error){
    if (promiseState.promise === lastPromise) {
      promiseState.error = error;
    }}

  
  return prms.then(promiseFulfilledACB).catch(errorACB)

}