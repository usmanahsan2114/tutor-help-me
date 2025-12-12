export default function TutorPage({ params }: { params: { tutorId: string } }) {
  return (
    <div>
      <h1>Tutor ID: {params.tutorId}</h1>
    </div>
  );
}
