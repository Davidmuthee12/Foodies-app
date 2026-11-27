export default async function MealsDetails({ params }) {
  const { slug } = await params;
  return (
    <>
      <h1>This is meal: {slug}</h1>
    </>
  );
}
