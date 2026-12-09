// Generate a unique random base32 TOTP secret locally. Do not commit the result.
import {randomBytes} from 'node:crypto';
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567', data=randomBytes(20);
let acc=0,bits=0,secret='';
for(const byte of data){
 acc=(acc<<8)|byte;bits+=8;
 while(bits>=5){bits-=5;secret+=alphabet[(acc>>>bits)&31]}
}
if(bits)secret+=alphabet[(acc<<(5-bits))&31];
console.log(secret);
