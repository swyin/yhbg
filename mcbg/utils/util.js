const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

//把字符串转换成可json字符串
const formatStrCanJson=str=>{
  var s=str.replace(/\@\$/g,"'")//把@$转'
  s=s.replace(/\r|\n|\\s/g,"")//去掉所有换行符
  s=s.replace("},]","}]")//去掉},]里的,
  s=s.replace(/",}/g,"\"}")//去掉",}里的,
  return s
}

//打乱数组
const shuffle=arr2=>{
  var arr=arr2.slice()
  var len = arr.length;
  for (var i = 0; i < len - 1; i++) 
  {
      var index = parseInt(Math.random() * (len - i));
      var temp = arr[index];
      arr[index] = arr[len - i - 1];
      arr[len - i - 1] = temp;
  }
  return arr;
}

module.exports = {
  formatTime,
  formatStrCanJson,
  shuffle
}
