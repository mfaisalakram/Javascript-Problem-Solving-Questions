// debounce:

const debounce = (fn, delay) =>{
    let timerId;
  return function(...arg){
      clearTimeout(timerId);
      timerId =  setTimeout(()=>{
          fn(...arg);
      },delay)
  }
}

const search = (query) =>{
    console.log("searching for query: ", query);
}

const searchwithdebounce = debounce(search, 1000)

searchwithdebounce("a");
searchwithdebounce("ab");
searchwithdebounce("abc");


// throttle:


const throttle = (fn, delay) =>{
    let lastCall;
  return function(...arg){
     const now = Date.now();
     if(now - lastCall < delay){
         return;
     }
     lastCall = now;
     return fn(...arg);
  }
}


const sendChatMessage = (message) =>{
    console.log(message)
};

const sendWithThrottle = throttle(sendChatMessage, 1000)


sendWithThrottle("hi");
sendWithThrottle("hello");
sendWithThrottle("anyone");
