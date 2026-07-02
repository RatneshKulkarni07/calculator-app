    var inp = document.getElementById("c");
        function addAt(n){
            inp.value = inp.value+ n;
        }
        function clr(){
            inp.value = "";
        }
        function calculate(){
            inp.value = eval(inp.value);
        }
        function back(){
            inp.value = inp.value.substr(0,inp.value.length-1);
        }