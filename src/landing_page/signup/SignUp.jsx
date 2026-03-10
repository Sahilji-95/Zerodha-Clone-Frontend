import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3002/user/signup",
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.data.success) {
        alert("Signup successful");

        window.location.href = "http://localhost:3001";
      }
    } catch (error) {
      console.log(error);
      alert("Signup failed");
    }
  };

  return (
    <div className="container p-5">
      <div className="row justify-content-center d-flex">
        <div>
          <h2 className="text-muted text-center mt-5">
            Open a free demat and trading account online
          </h2>
          <h3 className="text-muted text-center mt-3">
            Start investing brokerage free and join a community of 1.6+ crore
            investors and traders
          </h3>
          <div className="row">
            <div className="col-6 mt-5 px-5">
              <img src="/media/images/account_open.svg" alt="SignUp" />
            </div>
            <div className="col-6 mt-5">
              <div className="row g-3">
                <form action="" method="post" onSubmit={handleSubmit}>
                  <div className="col">
                    <label
                      htmlFor="formGroupExampleInput"
                      className="form-label"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="First name"
                      aria-label="First name"
                      value={formData.firstName}
                      name="firstName"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col">
                    <label
                      htmlFor="formGroupExampleInput"
                      className="form-label"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Last name"
                      aria-label="Last name"
                      value={formData.lastName}
                      name="lastName"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="formGroupExampleInput"
                      className="form-label"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="formGroupExampleInput"
                      placeholder="Email"
                      value={formData.email}
                      name="email"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="formGroupExampleInput"
                      className="form-label"
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="formGroupExampleInput"
                      placeholder="Password"
                      value={formData.password}
                      name="password"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <div className="row">
                    <div className="col">
                      <button type="submit" className="btn btn-primary">
                        Submit
                      </button>
                    </div>
                    <div className="col">
                      <span>Already have an account?</span>
                      <Link to="/login">Login</Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
