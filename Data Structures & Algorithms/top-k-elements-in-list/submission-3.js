class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let myMap = new Map(); 

        for(let i=0; i< nums.length; i++){
            if(myMap.has(nums[i])){
                myMap.set(nums[i] , myMap.get(nums[i])+1);
            }else{
                myMap.set(nums[i] , 1);
            }
        }

        let sortedValues = [...myMap.entries()].sort((a, b) => b[1] - a[1]);
        let res = [];  
        for(let i =0; i< k; i++){
            res.push(sortedValues[i][0]);
        }

        return res; 
    }
}
