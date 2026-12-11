import { motion } from 'motion/react';
import { TEAM } from '../data/team';

export function AboutPage() {
    return (
        <section className="mx-auto max-w-[1120px] px-4 pb-12 md:px-5">
            <h1 className="pt-8 font-heading text-4xl text-white md:text-6xl">Who cooked this</h1>

            <ul className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-7 rounded-2xl bg-white p-4 md:p-8">
                {TEAM.map((member, index) => (
                    <motion.li
                        key={index}
                        initial={{ y: 24, rotate: 0 }}
                        animate={{ y: 0, rotate: index % 2 === 0 ? -0.8 : 0.8 }}
                        whileHover={{ y: -8, rotate: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="border-[1.5px] border-primary p-4 outline-1 -outline-offset-[7px] outline-primary"
                    >
                        <h2 className="border-b-2 border-destructive px-1 pt-1 pb-2.5 font-heading text-xl">
                            {member.fullName}
                        </h2>
                        {member.photo ? (
                            <img
                                src={member.photo}
                                alt={member.fullName}
                                className="mx-auto mt-3 aspect-[4/5] w-full max-w-60 object-cover"
                            />
                        ) : (
                            <div className="mx-auto mt-3 grid aspect-[4/5] w-full max-w-60 place-items-center bg-muted text-sm text-muted-foreground">
                                รอรูปถ่าย
                            </div>
                        )}
                        <dl className="grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-1.5 px-1 pt-3.5 pb-1 text-sm">
                            <dt className="font-semibold">ชื่อเล่น</dt>
                            <dd>{member.nickname}</dd>
                            <dt className="font-semibold">รหัสนักศึกษา</dt>
                            <dd className="tabular-nums">{member.studentId}</dd>
                            <dt className="font-semibold">หน้าที่</dt>
                            <dd>{member.role}</dd>
                        </dl>
                    </motion.li>
                ))}
            </ul>

            <p className="mt-6 max-w-[65ch] text-white">
                Recipe data and photos come from TheMealDB. Read the{' '}
                <a
                    href="https://www.themealdb.com/api.php"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-4"
                >
                    TheMealDB API documentation
                </a>
                .
            </p>
        </section>
    );
}
