import React, { useState } from 'react';
import { Form, Field } from 'react-final-form';
import './Inscription.css';

export default function Inscription() {
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const onSubmit = async (values, form) => {
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const response = await fetch('http://localhost:3001/user', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      });

      if (response.status === 200) {
        setSuccessMessage('Votre compte a bien été créé !');
        form.restart();
      } else if (response.status === 409) {
        setErrorMessage('Cet email est déjà utilisé.');
      } else {
        setErrorMessage('Une erreur est survenue. Veuillez réessayer.');
      }
    } catch (error) {
      console.error('Erreur:', error);
      setErrorMessage('Une erreur est survenue. Veuillez vérifier votre connexion.');
    }
  };

  return (
    <div className="inscription-container">
      <div className="inscription-box">
        <h1>Créer un compte</h1>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        <Form
          onSubmit={onSubmit}
          validate={(values) => {
            const errors = {};
            if (!values.name) {
              errors.name = 'Le pseudo est requis.';
            }
            if (!values.email) {
              errors.email = 'L\'email est requis.';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
              errors.email = 'L\'email n\'est pas valide.';
            }
            if (!values.password) {
              errors.password = 'Le mot de passe est requis.';
            }
            if (!values.confirmPassword) {
              errors.confirmPassword = 'La confirmation du mot de passe est requise.';
            } else if (values.password && values.confirmPassword !== values.password) {
              errors.confirmPassword = 'Les mots de passe ne correspondent pas.';
            }
            return errors;
          }}
          render={({ handleSubmit, submitting }) => (
            <form onSubmit={handleSubmit} className="inscription-form">
              <div className="form-group">
                <label htmlFor="name">Pseudo</label>
                <Field name="name">
                  {({ input, meta }) => (
                    <>
                      <input
                        {...input}
                        id="name"
                        type="text"
                        className="form-input"
                        placeholder="Entrez votre pseudo"
                      />
                      {meta.touched && meta.error ? (
                        <span className="error-text">{meta.error}</span>
                      ) : null}
                    </>
                  )}
                </Field>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <Field name="email">
                  {({ input, meta }) => (
                    <>
                      <input
                        {...input}
                        id="email"
                        type="email"
                        className="form-input"
                        placeholder="Entrez votre email"
                      />
                      {meta.touched && meta.error ? (
                        <span className="error-text">{meta.error}</span>
                      ) : null}
                    </>
                  )}
                </Field>
              </div>

              <div className="form-group">
                <label htmlFor="password">Mot de passe</label>
                <Field name="password">
                  {({ input, meta }) => (
                    <>
                      <input
                        {...input}
                        id="password"
                        type="password"
                        className="form-input"
                        placeholder="Entrez votre mot de passe"
                      />
                      {meta.touched && meta.error ? (
                        <span className="error-text">{meta.error}</span>
                      ) : null}
                    </>
                  )}
                </Field>
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmer votre mot de passe</label>
                <Field name="confirmPassword">
                  {({ input, meta }) => (
                    <>
                      <input
                        {...input}
                        id="confirmPassword"
                        type="password"
                        className="form-input"
                        placeholder="Confirmez votre mot de passe"
                      />
                      {meta.touched && meta.error ? (
                        <span className="error-text">{meta.error}</span>
                      ) : null}
                    </>
                  )}
                </Field>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="submit-button"
              >
                {submitting ? 'En cours...' : 'Valider'}
              </button>
            </form>
          )}
        />
      </div>
    </div>
  );
}
