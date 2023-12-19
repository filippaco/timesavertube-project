function resolvePromise(prms, promiseState) {
  // Initialize promiseState properties
  promiseState.promise = prms;
  promiseState.data = null;
  promiseState.error = null;

  // Define the data callback function
  function promiseDataACB(data) {
      if (promiseState.promise === prms)
          promiseState.data = data;
  }

  // Define the error callback function
  function errorACB(error) {
    if (promiseState.promise === prms)
      promiseState.error = error;
  }

  // Attempt to resolve the promise and handle the result,
  if (promiseState.promise !== null )  
      prms.then(promiseDataACB).catch(errorACB);

}

export default resolvePromise;