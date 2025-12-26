import COVER_IMAGE from "/src/assets/LOGIN.jpg";

function Cover() {
  return (
    <div
      className="col-md-6 position-relative d-flex align-items-center text-white"
      style={{
        backgroundImage: `url(${COVER_IMAGE})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="position-absolute top-0 start-50 translate-middle-x text-center py-3 w-100">
        <h1 className="display-6 fw-bold">Turn Your Idea into Reality</h1>
        <p className="fs-5">
          Start building your dream project with the appropriate mentor.
        </p>
      </div>
    </div>
  );
}

export default Cover;
