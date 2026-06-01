import "./CourseCard.css";

export default function CourseCard({ course }) {
  return (
    <div className="course-card">
      {/* img */}
      <img src={course.image} alt={course.title} className="course-image" />
      {/* content */}
      <div className="course-content">
        <h2 className="course-title">{course.title}</h2>
        <p className="course-desc">{course.description}</p>
        {/* info */}
        <div className="course-info">
          <span>
            <i class="fa-regular fa-clock"></i> {course.price}
          </span>
          <span>
            <i class="fa-solid fa-book"></i>
            {course.category}
          </span>
        </div>
        <button className="enroll-btn">Enroll Now</button>
      </div>
    </div>
  );
}

// export default function CourseCard({ img, title, desc, duraction, mode }) {
//   return (
//     <div className="course-card">
//       {/* img */}
//       <img src={img} alt={title} className="course-image" />
//       {/* content */}
//       <div className="course-content">
//         <h2 className="course-title">{title}</h2>
//         <p className="course-desc">{desc}</p>
//         {/* info */}
//         <div className="course-info">
//           <span>
//             <i class="fa-regular fa-clock"></i> {duraction}
//           </span>
//           <span>
//             <i class="fa-solid fa-book"></i>
//             {mode}
//           </span>
//         </div>
//         <button className="enroll-btn">Enroll Now</button>
//       </div>
//     </div>
//   );
// }