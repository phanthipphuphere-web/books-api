# books-api — ใบงานที่ 2 API Design, Routing และ Payload

## ทรัพยากรในโปรเจกต์
| โฟลเดอร์ | เนื้อหา | ไฟล์ทดสอบ |
|---|---|---|
| `src/books` | ตัวอย่างตามใบงาน ตอนที่ 0–5 | `books.http` |
| `src/equipments` | โจทย์ที่ 1 ระบบยืมอุปกรณ์ของห้องปฏิบัติการ | `equipments.http` |
| `src/menus` | โจทย์ที่ 2 ระบบรายการอาหารของโรงอาหาร | `menus.http` |
| `src/bookings` | โจทย์ที่ 3 ระบบจองห้องประชุม | `bookings.http` |
| `src/common` | ฟังก์ชันที่ใช้ร่วมกัน: Pagination และการตรวจ Body | |

## วิธีรัน
```
npm install
npm run start:dev
```
เปิดไฟล์ `.http` ใน VS Code (ส่วนขยาย REST Client) แล้วกด Send Request
ข้อมูลเก็บในหน่วยความจำ เริ่มเซิร์ฟเวอร์ใหม่ข้อมูลจะกลับเป็นค่าตั้งต้น

## ลำดับเส้นทางใน Log (RouterExplorer)
```
Mapped {/books, GET} (version: 1)
Mapped {/books/search, GET} (version: 1)
Mapped {/books/:id, GET} (version: 1)
Mapped {/books, POST} (version: 1)
Mapped {/books/:id, PATCH} (version: 1)
Mapped {/books/:id, DELETE} (version: 1)
Mapped {/equipments, GET} (version: 1)
Mapped {/equipments/search, GET} (version: 1)
Mapped {/equipments/:id, GET} (version: 1)
Mapped {/equipments, POST} (version: 1)
Mapped {/equipments/:id, PATCH} (version: 1)
Mapped {/equipments/:id, DELETE} (version: 1)
Mapped {/menus, GET} (version: 1)
Mapped {/menus/search, GET} (version: 1)
Mapped {/menus/:id, GET} (version: 1)
Mapped {/menus, POST} (version: 1)
Mapped {/menus/:id, PATCH} (version: 1)
Mapped {/menus/:id, DELETE} (version: 1)
Mapped {/bookings, GET} (version: 1)
Mapped {/bookings/search, GET} (version: 1)
Mapped {/bookings/:id, GET} (version: 1)
Mapped {/bookings, POST} (version: 1)
Mapped {/bookings/:id, PATCH} (version: 1)
Mapped {/bookings/:id, DELETE} (version: 1)
```
