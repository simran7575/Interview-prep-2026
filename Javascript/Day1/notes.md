Whats is Execution Context?
Ans - Everything in JavaScript happens inside the execution context. So it is like the environment JavaScript used to run the code. Inside execution context, we have two things. One is memory, which is also variable environment, and the execution context, which is also execution context every time a function is called.


What is Creation Phase?
Ans - Creation phase or memory creation phase is the first phase of JavaScript execution. It runs before any line of code is executed. It basically assigns memory to variables and functions. It scans the entire code before execution. For variables, it assigns a special keyword undefined and its variable, whereas functions full body is assigned a value in memory as a key-value pair.


What is Execution Phase?
Ans - The second phase of execution context is called execution phase where the code gets executed line by line. In execution context, the code gets executed and memory is extracted from local memory of execution context.


What is Call Stack?
Ans - So call stack is basically a stack data structure in which execution contexts are pushed and popped. The first execution context pushed inside a call stack is known global execution context. If further a function is invoked, it creates a new execution context and push it inside the call stack. Once the function is finished executing, the execution context is popped out of the call stack and the control gets back to where the function was invoked. Once the JavaScript code is executed, global execution context is also removed from call stack.


What is Hoisting?
Ans - Hoisting is basically that during memory creation phase, the variables and functions were assigned memory even before the code has started executing. The variables are assigned value as undefined and the function's full body is assigned as value. So even if we try to access variable before initializing and assigning it a value, its value is undefined. And even before we declare a function, we can call since it is already there in memory. This is called hoisting.
