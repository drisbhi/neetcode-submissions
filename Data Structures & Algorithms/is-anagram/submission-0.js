class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false; 
         let myMap = new Map();
         for(let i=0; i < s.length; i++){
            if(myMap.has(s.charAt(i))){
               myMap.set(s.charAt(i) , myMap.get(s.charAt(i)) + 1); 
            }else{
                myMap.set(s.charAt(i) , 1); 
            }
         }
          for(let i=0; i < t.length; i++){
            if(myMap.has(t.charAt(i))){
               myMap.set(t.charAt(i) , myMap.get(t.charAt(i)) - 1); 
            } else {
                return false;
            }
         }

         for(let [key, val] of myMap){
            if(val !== 0) return false; 
         }

         return true; 
    }
}
