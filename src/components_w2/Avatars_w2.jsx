import React, { useState } from "react";
import "../styles/Avatars.css";
import Header_w2 from './Header_w2';
import EmployeeProfile_w2 from './EmployeeProfile_w2';
import RequiredInfo_w2 from './RequiredInfo_w2';
import TrainingVideos_w2 from './TrainingVideos_w2';

const Avatars = () => {
	const [comment, setComment] = useState("");

	// Event handlers for all clickable components
	const handleBackClick = () => {
		console.log("Back button clicked (w2)");
	};

	const handleClockClick = () => {
		console.log("Clock icon clicked (w2)");
	};

	const handleAvatarClick = () => {
		console.log("Avatar clicked (w2)");
	};

	const handleNameClick = () => {
		console.log("Name clicked (w2)");
	};

	const handleEmailClick = () => {
		console.log("Email clicked (w2)");
	};

	const handleRequiredInfoClick = () => {
		console.log("Required Information clicked (w2)");
	};

	const handleDesignationClick = () => {
		console.log("Designation clicked (w2)");
	};

	const handleDivisionClick = () => {
		console.log("Division clicked (w2)");
	};

	const handleLocationClick = () => {
		console.log("Location clicked (w2)");
	};

	const handleManagerClick = () => {
		console.log("Manager clicked (w2)");
	};

	const handleSubmit = () => {
		console.log("Comment submitted:", comment);
		// Add your submit logic here
	};

	const handleCommentChange = (e) => {
		if (e.target.value.length <= 500) {
			setComment(e.target.value);
		}
	};

	const employeeData = {
		initials: "MK",
		name: "Manoj Kandan M",
		genId: "255048878",
		email: "Manoj.kandan@partner.samsung.com",
		designation: "Outsourcing",
		division: "Tech Strategy Team\\Smart Infra Group\\Information System & AI Tools",
		manager: "Ravindra S R (06786669)",
		isOnline: true,
	};

	return (
		<div className="avatars-container">
			<Header_w2
				breadcrumb="My Workspace > Invitation & Visa Processing"
				title="Invitation & Visa Processing - (Report)"
				onBackClick={handleBackClick}
				onClockClick={handleClockClick}
			/>

			<EmployeeProfile_w2
				employee={employeeData}
				onAvatarClick={handleAvatarClick}
				onNameClick={handleNameClick}
				onEmailClick={handleEmailClick}
				onDesignationClick={handleDesignationClick}
				onDivisionClick={handleDivisionClick}
				onLocationClick={handleLocationClick}
				onManagerClick={handleManagerClick}
			/>

			<RequiredInfo_w2 onClick={handleRequiredInfoClick} />

			<TrainingVideos_w2 />

			{/* Comment Section */}
		
		</div>
	);
};

export default Avatars;
