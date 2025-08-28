import { useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import "./ApplicationForm.css";

const ApplicationForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const course = searchParams.get("course");
    const student = JSON.parse(localStorage.getItem("student"));
    const token = localStorage.getItem("token");
    const colleges = useSelector((state) => state.colleges.items);
    const college = colleges.find((c) => c._id === id);

    const [formData, setFormData] = useState({
        name: student?.name || "",
        email: student?.email || "",
        phone: "",
        category: "General",
        course: course || "",
        dob: "",
        scholarship: "",
        studyBackground: {
            highSchool: { board: "", percentage: "", yearOfPassing: "" },
            intermediate: { board: "", percentage: "", yearOfPassing: "" },
        },
        address: { street: "", city: "", state: "", zip: "" },
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    if (!student) {
        navigate("/signin");
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        // Handle nested objects (studyBackground, address)
        if (name.includes(".")) {
            const [parent, child, grandchild] = name.split(".");
            setFormData((prev) => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: grandchild
                        ? { ...prev[parent][child], [grandchild]: value }
                        : value,
                },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const res = await fetch("http://localhost:5000/api/applications", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ ...formData, college: college._id }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message || "Something went wrong");
            }

            const data = await res.json();
            setSuccess("Application submitted successfully 🎉");
            setFormData({
                ...formData,
                phone: "",
                category: "General",
                course: "",
                dob: "",
                scholarship: "",
                studyBackground: {
                    highSchool: { board: "", percentage: "", yearOfPassing: "" },
                    intermediate: { board: "", percentage: "", yearOfPassing: "" },
                },
                address: { street: "", city: "", state: "", zip: "" },
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="application-form-container">
            <h2 className="application-form-title">
                Apply for {college?.name}
            </h2>

            {error && <p className="application-error">{error}</p>}
            {success && <p className="application-success">{success}</p>}

            <form onSubmit={handleSubmit} className="application-form">
                <label>
                    Name:
                    <input type="text" name="name" value={formData.name} disabled />
                </label>

                <label>
                    Email:
                    <input type="email" name="email" value={formData.email} disabled />
                </label>

                <label>
                    Phone:
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        pattern="[0-9]{10}"
                        placeholder="10-digit phone number"
                    />
                </label>

                <label>
                    Category:
                    <select name="category" value={formData.category} onChange={handleChange} required>
                        <option value="General">General</option>
                        <option value="SC">SC</option>
                        <option value="ST">ST</option>
                        <option value="OBC">OBC</option>
                    </select>
                </label>

                <label>
                    Course:
                    <input
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        required
                        placeholder="Desired course of study"
                    />
                </label>

                <label>
                    Date of Birth:
                    <input
                        type="date"
                        name="dob"
                        value={formData.dob}
                        onChange={handleChange}
                        required
                        max={new Date().toISOString().split('T')[0]}
                    />
                </label>

                <label>
                    Scholarship (if any):
                    <input
                        type="text"
                        name="scholarship"
                        value={formData.scholarship}
                        onChange={handleChange}
                        placeholder="Scholarship name or details"
                    />
                </label>

                <div className="education-section">
                    <h3>High School Details</h3>
                    <div className="education-fields">
                        <input
                            type="text"
                            name="studyBackground.highSchool.board"
                            placeholder="Board/University"
                            value={formData.studyBackground.highSchool.board}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="number"
                            name="studyBackground.highSchool.percentage"
                            placeholder="Percentage/CGPA"
                            value={formData.studyBackground.highSchool.percentage}
                            onChange={handleChange}
                            min="0"
                            max="100"
                            step="0.01"
                            required
                        />
                        <input
                            type="number"
                            name="studyBackground.highSchool.yearOfPassing"
                            placeholder="Year of Passing"
                            value={formData.studyBackground.highSchool.yearOfPassing}
                            onChange={handleChange}
                            min="1950"
                            max={new Date().getFullYear()}
                            required
                        />
                    </div>
                </div>

                <div className="education-section">
                    <h3>Intermediate/Diploma Details</h3>
                    <div className="education-fields">
                        <input
                            type="text"
                            name="studyBackground.intermediate.board"
                            placeholder="Board/University"
                            value={formData.studyBackground.intermediate.board}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="number"
                            name="studyBackground.intermediate.percentage"
                            placeholder="Percentage/CGPA"
                            value={formData.studyBackground.intermediate.percentage}
                            onChange={handleChange}
                            min="0"
                            max="100"
                            step="0.01"
                            required
                        />
                        <input
                            type="number"
                            name="studyBackground.intermediate.yearOfPassing"
                            placeholder="Year of Passing"
                            value={formData.studyBackground.intermediate.yearOfPassing}
                            onChange={handleChange}
                            min="1950"
                            max={new Date().getFullYear()}
                            required
                        />
                    </div>
                </div>

                <div className="address-section">
                    <h3>Address</h3>
                    <div className="address-fields">
                        <input
                            type="text"
                            name="address.street"
                            placeholder="Street Address"
                            value={formData.address.street}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="address.city"
                            placeholder="City"
                            value={formData.address.city}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="address.state"
                            placeholder="State"
                            value={formData.address.state}
                            onChange={handleChange}
                            required
                        />
                        <input
                            type="text"
                            name="address.zip"
                            placeholder="ZIP Code"
                            value={formData.address.zip}
                            onChange={handleChange}
                            required
                            pattern="[0-9]{6}"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="application-submit-btn"
                    disabled={loading}
                >
                    {loading ? "Submitting..." : "Submit Application"}
                </button>
            </form>
        </div>
    );
};

export default ApplicationForm;