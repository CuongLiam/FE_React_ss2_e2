function greetingWithWeather(name, weather){
    switch (weather){
        case "sunny":{
            return `Chào ${name}! Hôm nay trời nắng tuyệt vời!`;
        }
        case "rainy":{
            return `Chào ${name}! Hôm nay trời mưa, hãy mang theo ô!`;
        }
        default:{
            return `Chào ${name}! Hôm nay thời tiết không xác định.`;
        }
    }
}

console.log(greetingWithWeather("ABC", "sunny"));
console.log(greetingWithWeather("ABC", "sunny"));
console.log(greetingWithWeather("opp", "sadkjaksd"));