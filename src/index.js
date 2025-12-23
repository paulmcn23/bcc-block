// Birmingham City Council - Access Blocked Page
// Cloudflare Worker Script

const HTML_CONTENT = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Access Blocked - Birmingham City Council</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        /* Birmingham City Council Color Scheme and Design */
        :root {
            --primary-blue: #003d7a;
            --secondary-blue: #0066cc;
            --light-blue: #e6f2ff;
            --success-green: #28a745;
            --danger-red: #dc3545;
            --warning-orange: #fd7e14;
            --text-dark: #333333;
            --text-light: #666666;
            --background-light: #f8f9fa;
            --border-color: #dee2e6;
            --white: #ffffff;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            color: var(--text-dark);
            background: linear-gradient(135deg, var(--light-blue) 0%, var(--white) 100%);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* Blocked Page Styles */
        .blocked-page {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem 0;
        }

        .blocked-content {
            background: var(--white);
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 61, 122, 0.15);
            padding: 3rem;
            text-align: center;
            max-width: 600px;
            width: 100%;
        }

        .logo-container {
            margin-bottom: 2rem;
        }

        .council-logo {
            max-width: 200px;
            height: auto;
            margin: 0 auto;
        }

        .blocked-message {
            text-align: center;
        }

        .warning-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
            display: block;
        }

        .blocked-message h1 {
            color: var(--danger-red);
            font-size: 2.5rem;
            font-weight: 600;
            margin-bottom: 1rem;
        }

        .main-message {
            font-size: 1.2rem;
            color: var(--text-dark);
            margin-bottom: 2rem;
            font-weight: 500;
        }

        .details {
            text-align: left;
            margin: 2rem 0;
            padding: 1.5rem;
            background-color: var(--background-light);
            border-radius: 8px;
            border-left: 4px solid var(--primary-blue);
        }

        .details h2 {
            color: var(--primary-blue);
            font-size: 1.1rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
            margin-top: 1rem;
        }

        .details h2:first-child {
            margin-top: 0;
        }

        .details p {
            color: var(--text-light);
            font-size: 0.95rem;
            line-height: 1.5;
        }

        .contact-info {
            background-color: var(--primary-blue);
            color: var(--white);
            padding: 1.5rem;
            border-radius: 8px;
            margin-top: 2rem;
        }

        .contact-info h3 {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
        }

        .contact-info p {
            font-size: 0.95rem;
            opacity: 0.9;
        }

        /* Footer */
        .footer {
            background-color: var(--primary-blue);
            color: var(--white);
            padding: 1.5rem 0;
            text-align: center;
            margin-top: auto;
        }

        .footer p {
            opacity: 0.9;
            font-size: 0.9rem;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
            .blocked-content {
                padding: 2rem 1.5rem;
                margin: 1rem;
            }

            .council-logo {
                max-width: 150px;
            }

            .blocked-message h1 {
                font-size: 2rem;
            }

            .main-message {
                font-size: 1.1rem;
            }

            .warning-icon {
                font-size: 2.5rem;
            }
        }

        @media (max-width: 480px) {
            .blocked-content {
                padding: 1.5rem 1rem;
            }

            .council-logo {
                max-width: 120px;
            }

            .blocked-message h1 {
                font-size: 1.8rem;
            }

            .main-message {
                font-size: 1rem;
            }
        }
    </style>
</head>
<body>
    <main class="blocked-page">
        <div class="container">
            <div class="blocked-content">
                <div class="logo-container">
                    <img src="https://citysave.org.uk/app/uploads/2021/08/birmingham-city-council-vector-logo.png" 
                         alt="Birmingham City Council" 
                         class="council-logo">
                </div>
                
                <div class="blocked-message">
                    <div class="warning-icon">⚠️</div>
                    <h1>Access Blocked</h1>
                    <p class="main-message">
                        The website you are trying to access has been blocked by Birmingham City Council's web filtering policy.
                    </p>
                    
                    <div class="details">
                        <h2>What does this mean?</h2>
                        <p>This website has been identified as potentially harmful, inappropriate, or against council policy. Access has been restricted to protect the council's network and users.</p>
                        
                        <h2>What should I do?</h2>
                        <p>If you believe this website should be accessible for legitimate business purposes, please contact your system administrator or IT support team.</p>
                    </div>
                    
                    <div class="contact-info">
                        <h3>Need Help?</h3>
                        <p>Contact your administrator or IT support team for assistance.</p>
                    </div>
                </div>
            </div>
        </div>
    </main>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 Birmingham City Council. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    // Return the blocked page HTML with appropriate headers
    return new Response(HTML_CONTENT, {
      headers: {
        'content-type': 'text/html;charset=UTF-8',
        'cache-control': 'public, max-age=3600', // Cache for 1 hour
        'x-robots-tag': 'noindex, nofollow', // Prevent search engine indexing
      },
      status: 200
    });
  },
};
