const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Configuration email (à configurer selon votre service email)
// Pour Gmail, vous devrez utiliser un "App Password"
const transporter = nodemailer.createTransport({
    service: 'gmail', // ou autre service (outlook, yahoo, etc.)
    auth: {
        user: process.env.EMAIL_USER || 'votre-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'votre-mot-de-passe-application'
    }
});

// RIB et informations bancaires (à remplacer par vos vraies informations)
const BANK_DETAILS = {
    iban: 'FR76 XXXX XXXX XXXX XXXX XXXX XXX',
    bic: 'XXXXXXXXXXX',
    titulaire: 'BOIS DE CHAUFFAGE SARL',
    referencePrefix: 'BOIS-'
};

// Générer une référence de commande
function generateOrderReference() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${BANK_DETAILS.referencePrefix}${timestamp}-${random}`;
}

// Route pour traiter les commandes
app.post('/api/order', async (req, res) => {
    try {
        const orderData = req.body;
        const orderReference = generateOrderReference();
        
        // Créer le contenu de l'email
        const orderItemsHTML = orderData.items.map(item => 
            `<li>${item.name}: ${item.quantity} ${item.unit} × ${item.price.toFixed(2)} € = ${(item.price * item.quantity).toFixed(2)} €</li>`
        ).join('');
        
        const emailHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #8B4513; color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; background: #f5f5f5; }
                    .order-details { background: white; padding: 20px; margin: 20px 0; border-radius: 5px; }
                    .bank-details { background: #fff3cd; padding: 20px; margin: 20px 0; border-left: 4px solid #ffc107; }
                    .total { font-size: 1.5em; font-weight: bold; color: #ff6b6b; text-align: center; padding: 20px; }
                    .reference { font-size: 1.3em; font-weight: bold; color: #8B4513; text-align: center; padding: 15px; background: #f0f0f0; border-radius: 5px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🔥 Confirmation de votre commande</h1>
                    </div>
                    <div class="content">
                        <p>Bonjour <strong>${orderData.nom}</strong>,</p>
                        <p>Merci pour votre commande ! Nous avons bien reçu votre demande.</p>
                        
                        <div class="order-details">
                            <h2>Détails de la commande</h2>
                            <p><strong>Référence:</strong> <span class="reference">${orderReference}</span></p>
                            <p><strong>Date de livraison souhaitée:</strong> ${new Date(orderData.dateLivraison).toLocaleDateString('fr-FR')}</p>
                            <p><strong>Adresse de livraison:</strong><br>
                            ${orderData.adresse}<br>
                            ${orderData.codePostal} ${orderData.ville}</p>
                            
                            <h3>Articles commandés:</h3>
                            <ul>
                                ${orderItemsHTML}
                            </ul>
                            
                            <div class="total">Total: ${orderData.total.toFixed(2)} €</div>
                        </div>
                        
                        <div class="bank-details">
                            <h2>💳 Informations de paiement</h2>
                            <p>Veuillez effectuer le virement bancaire avec les informations suivantes:</p>
                            <p><strong>Référence à indiquer:</strong> <span class="reference">${orderReference}</span></p>
                            <p><strong>Bénéficiaire:</strong> ${BANK_DETAILS.titulaire}</p>
                            <p><strong>IBAN:</strong> ${BANK_DETAILS.iban}</p>
                            <p><strong>BIC:</strong> ${BANK_DETAILS.bic}</p>
                            <p><strong>Montant:</strong> ${orderData.total.toFixed(2)} €</p>
                            <p style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #ddd;">
                                <strong>⚠️ IMPORTANT:</strong> N'oubliez pas d'indiquer la référence <strong>${orderReference}</strong> dans le libellé du virement pour que nous puissions traiter votre commande rapidement.
                            </p>
                        </div>
                        
                        <p>Une fois le paiement reçu, nous vous confirmerons la date de livraison.</p>
                        <p>Pour toute question, n'hésitez pas à nous contacter.</p>
                        <p>Cordialement,<br>L'équipe Bois de Chauffage</p>
                    </div>
                </div>
            </body>
            </html>
        `;
        
        // Envoyer l'email
        const mailOptions = {
            from: process.env.EMAIL_USER || 'votre-email@gmail.com',
            to: orderData.email,
            subject: `Confirmation de commande - ${orderReference}`,
            html: emailHTML,
            // Copie pour vous (optionnel)
            cc: process.env.EMAIL_USER || undefined
        };
        
        await transporter.sendMail(mailOptions);
        
        // Réponse JSON
        res.json({
            success: true,
            message: 'Commande enregistrée avec succès. Email envoyé.',
            reference: orderReference
        });
        
    } catch (error) {
        console.error('Error processing order:', error);
        res.status(500).json({
            success: false,
            error: 'Erreur lors du traitement de la commande'
        });
    }
});

// Route pour servir la page principale
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📧 Configurez vos identifiants email dans les variables d'environnement EMAIL_USER et EMAIL_PASS`);
});

