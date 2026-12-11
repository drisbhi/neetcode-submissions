class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let res = []; 
        let myMap = new Map(); 
        for(let i=0; i< strs.length;i++){
           let order = strs[i].split('').sort().join('');

            if(myMap.has(order)){
              myMap.get(order).push(strs[i]);
            }else{
                 myMap.set( order, [strs[i]]);
            } 
        }
        
        for( let [key,value] of myMap){
           res.push(value);
        }

        return res; 
    }
}
