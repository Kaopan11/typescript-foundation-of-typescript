type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return (user.age ?? 0) >= 18;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
//'user.age' is possibly 'undifined'
// มีการใช้ ? ที่ age แต่สร้าง function หาอายุที่ 18 พอเรียกใช้  function นี้ทั้งที่ไม่มีค่า age เข้าไปคำนวนใน function ทำให้ error
