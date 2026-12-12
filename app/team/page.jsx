import TeamGrid from '../../components/TeamGrid';

export const metadata = { title: 'الفريق' };

export default function Team() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="wrap py-16 lg:py-20">
          <p className="eyebrow mb-5">الفريق</p>
          <h1 className="h1 max-w-3xl mb-6">من يعمل على ملفك، تعرفه بالاسم والدرجة.</h1>
          <p className="lede max-w-2xl">
            ثمانية محامين ومستشارين. كل واحد مسؤول عن مجال محدد، وكل تكليف يُسند إلى واحد منهم
            يبقى معه حتى النهاية.
          </p>
        </div>
      </section>
      <div className="wrap py-16">
        <TeamGrid />
      </div>
    </>
  );
}
