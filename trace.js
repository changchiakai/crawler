
const axios = require('axios');

async function testLatency() {
    const startTime = Date.now();
    try {
        const response = await axios.post('http://dssg.jiatoutrade.com/meitu_sg', {
            "app": {
                "bundle": "973337925",
                "id": "318",
                "name": "makeupplus_-_virtual_makeup",
                "publisher": {
                    "id": "318",
                    "name": "makeupplus_-_virtual_makeup"
                },
                "storeurl": "https://apps.apple.com/us/app/makeupplus-virtual-makeup/id973337925"
            },
            "at": 1,
            "bcat": [
                "IAB25",
                "IAB7-39"
            ],
            "cur": [
                "USD"
            ],
            "device": {
                "connectiontype": 6,
                "devicetype": 4,
                "dpidmd5": "c0734f95a64344254149530575b21224",
                "geo": {
                    "city": "ratchathewi (khwaeng samsen nai)",
                    "country": "THA",
                    "lat": 0.0,
                    "lon": 0.0,
                    "region": "bangkok",
                    "type": 2
                },
                "ifa": "C44FABF2-5FFC-43FD-A722-104F74E1984F",
                "ip": "49.230.1.216",
                "js": 1,
                "language": "th",
                "make": "apple",
                "mccmnc": "65535-65535",
                "model": "iphone12",
                "os": "ios",
                "osv": "17.3.1",
                "ua": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_3_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148"
            },
            "ext": {
                "srclist": [
                    "mt"
                ]
            },
            "id": "b71e69852acbb45f",
            "imp": [
                {
                    "banner": {
                        "api": [
                            5
                        ],
                        "format": [
                            {
                                "h": 480,
                                "w": 320
                            }
                        ],
                        "h": 480,
                        "mimes": [
                            "image/jpeg",
                            "image/jpg",
                            "image/png",
                            "image/gif",
                            "text/html",
                            "text/javascript"
                        ],
                        "w": 320
                    },
                    "bidfloor": 0.1110,
                    "bidfloorcur": "USD",
                    "exp": 3600,
                    "id": "1",
                    "instl": 1,
                    "secure": 0,
                    "tagid": "318003"
                }
            ],
            "regs": {
                "ext": {
                    "us_privacy": "1---"
                }
            },
            "tmax": 300,
            "user": {
                "id": "437b2c02386e3f634f2ae9480ba39467"
            }
        });

        const endTime = Date.now();
        const latency = endTime - startTime;
        console.log("response:" , response);
        console.log(`请求成功，延迟为 ${latency} 毫秒`);
    } catch (error) {
        console.error('请求失败:', error);
    }
}


function test(){

    // for(let i=0; i<100;i++){
        testLatency();
    // }
}

test();