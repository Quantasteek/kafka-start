import kafka from './client.js';

async function init(){
    const admin = kafka.admin()
    console.log("Admin connecting");
    await admin.connect()
    console.log("Admin connection success");
    console.log("Creating Topic rider-updates");
    
    admin.createTopics({
        topics:[{
            topic:'rider-updates',
            numPartitions:2,
        }]
    })
    console.log("Created Topic rider-updates");
    
    console.log("Disconnecting Admin");
    await admin.disconnect()
    console.log("Admin disconnected");
}
init();