export const handleKeyPress = (e)=>{
  if(e.key !== "Backspace" && !/[0-9]/.test(e.key)){
    e.preventDefault();
  }
}