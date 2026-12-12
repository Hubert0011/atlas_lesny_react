import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const newErrors = {
      name: formData.name.trim() === '',
      email: !emailPattern.test(formData.email.trim()),
      message: formData.message.trim().length < 10,
    };

    setErrors(newErrors);

    if (!newErrors.name && !newErrors.email && !newErrors.message) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } else {
      setIsSubmitted(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div className="contact-header">
          <h1>Skontaktuj się z nami</h1>
          <p>
            Znalazłeś błąd merytoryczny? Masz pytania dotyczące atlasu? Wypełnij poniższy formularz, a postaramy się odpowiedzieć jak najszybciej.
          </p>
        </div>

        <div className="contact-form-container">
          <form id="contact-form" className="custom-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Imię i nazwisko</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="np. Jan Kowalski"
                className={errors.name ? 'input-error' : ''}
                value={formData.name}
                onChange={handleChange}
                required
              />
              {errors.name && <span className="error-msg">Proszę podać imię.</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Adres e-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="jan.kowalski@email.com"
                className={errors.email ? 'input-error' : ''}
                value={formData.email}
                onChange={handleChange}
                required
              />
              {errors.email && <span className="error-msg">Proszę podać poprawny adres e-mail.</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Temat wiadomości</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Wybierz temat...</option>
                <option value="pytanie">Pytanie do redakcji</option>
                <option value="blad">Zgłoszenie błędu w atlasie</option>
                <option value="inne">Inne</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Treść wiadomości</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Wpisz swoją wiadomość tutaj..."
                className={errors.message ? 'input-error' : ''}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              {errors.message && (
                <span className="error-msg">Treść wiadomości musi zawierać minimum 10 znaków.</span>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-submit">
              Wyślij wiadomość
            </button>

            {isSubmitted && (
              <div id="form-status" className="form-status success">
                Dziękujemy! Twoja wiadomość została poprawnie wysłana.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}