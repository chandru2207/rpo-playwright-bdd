import {Client} from 'pg';

const DBclient = new Client({
    user: 'postgres',
    host: '13.126.16.186',
    database: 'repo_new',
    password: 'Kh12sdQw1331dsAqQw2',
    port: 5432, 
});

async function connectDB(){
    await DBclient.connect();
}

async function disconnectDB(){
    await DBclient.end();
}

async function getOTP(phone){
const result = await DBclient.query('SELECT login_otp from users WHERE phone=$1',[phone]);
return result.rows[0]?.login_otp;
}

export { connectDB, disconnectDB, getOTP};