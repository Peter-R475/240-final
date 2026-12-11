export interface TeamMember {
    fullName: string;
    nickname: string;
    studentId: string;
    role: string;
    /** Put the file in public/team/ and set e.g. '/team/name.jpg'. */
    photo: string | null;
}

export const TEAM: TeamMember[] = [
    {
        fullName: 'ระพีพัฒน์ วรรณสำราญ',
        nickname: 'พี',
        studentId: '1680703947',
        role: 'หน้า Collection, หน้า Random, หน้า About, Navigation และ Theme',
        photo: '/team/member1.jpg',
    },
    {
        fullName: 'ภัทรพล รอดอุปการ',
        nickname: 'Big',
        studentId: '1680704473',
        role: 'หน้า Items, หน้า Detail และการดึงข้อมูลจาก API',
        photo: '/team/member2.jpg',
    },
];
