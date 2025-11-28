var twoSum = function(nums, target) {

    let a = nums[0]
    let i = 1;
    let b = nums.length - 1
    let c = 0
    while(i >! b){

      if(a + nums[i] === target){
        return [c, i]
      }else if(i === b){
        c++
        a = nums[c]
        i = c + 1;
      }else {
        i++;
      }
       
    }
    
    
};