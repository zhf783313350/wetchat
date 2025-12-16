const formatTime = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()
  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, 
    second].map(formatNumber).join(':')}`
}
const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}
export const sayHello=()=>{
  console.log('日志打印出来的数据:张海锋')
}
const formatYearMonth =date=>{
  const year=date.getFullYear()
  const month=date.getMonth()+1
  return `${year}-${formatNumber(month)}`
}
module.exports = {
  formatTime:formatTime,
  sayHello:sayHello,
  formatYearMonth:formatYearMonth
}
 

