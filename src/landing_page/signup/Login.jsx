import { useState } from "react";
import axios from "axios";

function SignUp() {
  const [formData, setFormData] = useState({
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
        "http://localhost:3002/user/login",
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.data.success) {
        window.location.href = "http://localhost:3001";
      }
    } catch (error) {
      console.log(error);
      alert("Login failed");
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
                      type="text"
                      className="form-control"
                      id="formGroupExampleInput"
                      placeholder="Password"
                      value={formData.password}
                      name="password"
                      required
                      onChange={handleChange}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Login
                  </button>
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
