class UserStoryGenerator {
    constructor() {
        this.form = document.getElementById('user-story-form');
        this.ideaDescription = document.getElementById('idea-description');
        this.charCount = document.getElementById('char-count');
        this.generateBtn = document.getElementById('generate-btn');
        this.outputPlaceholder = document.getElementById('output-placeholder');
        this.outputContent = document.getElementById('output-content');
        this.userStoryOutput = document.getElementById('user-story-output');
        this.copyBtn = document.getElementById('copy-btn');
        this.regenerateBtn = document.getElementById('regenerate-btn');
        
        this.templates = {
            'ecommerce': {
                idea: 'A search and filter system that allows customers to quickly find products by category, price range, brand, ratings, and other relevant attributes to improve shopping experience.',
                domain: 'E-commerce',
                user: 'Online shopper who wants to find specific products quickly, has limited time, prefers efficient browsing, and values good deals and product quality.',
                website: 'shop.example.com'
            },
            'saas-dashboard': {
                idea: 'A comprehensive analytics dashboard that displays key performance indicators, user engagement metrics, and business insights with real-time data visualization.',
                domain: 'SaaS',
                user: 'Business manager or data analyst who needs to monitor KPIs, make data-driven decisions, and report on business performance to stakeholders.',
                website: 'analytics.example.com'
            },
            'mobile-notifications': {
                idea: 'A smart notification system that sends personalized, timely alerts to users about relevant updates, promotions, or important information based on their preferences and behavior.',
                domain: 'Productivity',
                user: 'Mobile app user who wants to stay informed about important updates, prefers relevant notifications, and doesn\'t want to be overwhelmed with spam.',
                website: 'app.example.com'
            },
            'user-onboarding': {
                idea: 'An interactive onboarding flow that guides new users through account setup, feature discovery, and initial configuration to ensure successful product adoption.',
                domain: 'SaaS',
                user: 'New user who is unfamiliar with the platform, wants to get started quickly, needs guidance on key features, and prefers step-by-step instructions.',
                website: 'onboard.example.com'
            }
        };
        
        this.userStoryTemplates = [
            "As a {role}, I want to {action} so that {benefit}.",
            "As a {role}, I need to {action} in order to {benefit}.",
            "As a {role}, I want the ability to {action} so I can {benefit}."
        ];
        
        this.priorityWeights = {
            'Critical': ['security', 'payment', 'login', 'data loss', 'crash'],
            'High': ['search', 'performance', 'core feature', 'user experience'],
            'Medium': ['enhancement', 'improvement', 'optimization', 'analytics'],
            'Low': ['nice to have', 'cosmetic', 'minor', 'future']
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateCharacterCount();
    }
    
    bindEvents() {
        // Character count
        this.ideaDescription.addEventListener('input', () => {
            this.updateCharacterCount();
        });
        
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.generateUserStory();
        });
        
        // Copy button
        this.copyBtn.addEventListener('click', () => {
            this.copyToClipboard();
        });
        
        // Regenerate button
        this.regenerateBtn.addEventListener('click', () => {
            this.generateUserStory();
        });
        
        // Template cards
        document.querySelectorAll('.template-card').forEach(card => {
            card.addEventListener('click', () => {
                const template = card.dataset.template;
                this.loadTemplate(template);
            });
        });
    }
    
    updateCharacterCount() {
        const count = this.ideaDescription.value.length;
        this.charCount.textContent = count;
        
        // Update character count color
        this.charCount.className = '';
        if (count >= 100) {
            this.charCount.classList.add('valid');
        } else if (count >= 50) {
            this.charCount.classList.add('warning');
        }
    }
    
    loadTemplate(templateKey) {
        const template = this.templates[templateKey];
        if (!template) return;
        
        // Fill form with template data
        document.getElementById('idea-description').value = template.idea;
        document.getElementById('website-domain').value = template.website;
        document.getElementById('product-domain').value = template.domain;
        document.getElementById('target-user').value = template.user;
        
        this.updateCharacterCount();
        this.showToast('Template loaded successfully!');
    }
    
    generateUserStory() {
        const formData = this.getFormData();
        
        if (!this.validateForm(formData)) {
            return;
        }
        
        this.setLoadingState(true);
        
        // Simulate API call with realistic delay
        setTimeout(() => {
            const userStory = this.createUserStory(formData);
            this.displayUserStory(userStory);
            this.setLoadingState(false);
        }, 1500 + Math.random() * 1000);
    }
    
    getFormData() {
        return {
            ideaDescription: document.getElementById('idea-description').value.trim(),
            websiteDomain: document.getElementById('website-domain').value.trim(),
            additionalContext: document.getElementById('additional-context').value.trim(),
            productDomain: document.getElementById('product-domain').value,
            targetUser: document.getElementById('target-user').value.trim(),
            priorityLevel: document.getElementById('priority-level').value,
            includeAcceptanceCriteria: document.getElementById('include-acceptance-criteria').checked,
            includeDependencies: document.getElementById('include-dependencies').checked,
            includeEpicContext: document.getElementById('include-epic-context').checked
        };
    }
    
    validateForm(formData) {
        if (formData.ideaDescription.length < 100) {
            this.showToast('Please provide at least 100 characters in the idea description.', 'error');
            return false;
        }
        
        if (!formData.productDomain) {
            this.showToast('Please select a product domain.', 'error');
            return false;
        }
        
        return true;
    }
    
    createUserStory(formData) {
        const userRole = this.extractUserRole(formData);
        const userAction = this.extractUserAction(formData);
        const userBenefit = this.extractUserBenefit(formData);
        const priority = this.determinePriority(formData);
        
        const template = this.userStoryTemplates[Math.floor(Math.random() * this.userStoryTemplates.length)];
        const mainStory = template
            .replace('{role}', userRole)
            .replace('{action}', userAction)
            .replace('{benefit}', userBenefit);
        
        const userStory = {
            title: this.generateTitle(formData),
            story: mainStory,
            priority: priority,
            acceptanceCriteria: formData.includeAcceptanceCriteria ? this.generateAcceptanceCriteria(formData) : null,
            dependencies: formData.includeDependencies ? this.generateDependencies(formData) : null,
            epicContext: formData.includeEpicContext ? this.generateEpicContext(formData) : null
        };
        
        return userStory;
    }
    
    extractUserRole(formData) {
        const roles = {
            'E-commerce': ['customer', 'shopper', 'buyer', 'online shopper'],
            'SaaS': ['user', 'business owner', 'team member', 'administrator'],
            'Healthcare': ['patient', 'healthcare provider', 'doctor', 'nurse'],
            'Education': ['student', 'teacher', 'learner', 'instructor'],
            'FinTech': ['investor', 'account holder', 'financial advisor', 'customer'],
            'Entertainment': ['viewer', 'user', 'content consumer', 'subscriber'],
            'Productivity': ['team member', 'project manager', 'professional', 'user'],
            'Social Media': ['user', 'content creator', 'social media user', 'member'],
            'Travel': ['traveler', 'booking agent', 'customer', 'trip planner'],
            'Food & Delivery': ['customer', 'food ordering user', 'diner', 'hungry customer']
        };
        
        const domainRoles = roles[formData.productDomain] || ['user'];
        
        // Try to extract role from target user description
        const userDesc = formData.targetUser.toLowerCase();
        for (const role of domainRoles) {
            if (userDesc.includes(role)) {
                return role;
            }
        }
        
        // Return random role from domain
        return domainRoles[Math.floor(Math.random() * domainRoles.length)];
    }
    
    extractUserAction(formData) {
        const idea = formData.ideaDescription.toLowerCase();
        
        // Common action patterns
        const actionPatterns = [
            { pattern: /search|find|look|discover/, action: 'search for and find relevant information' },
            { pattern: /track|monitor|follow|watch/, action: 'track and monitor progress' },
            { pattern: /update|modify|change|edit/, action: 'update and modify my information' },
            { pattern: /view|see|display|show/, action: 'view and access important information' },
            { pattern: /receive|get|obtain/, action: 'receive timely updates and notifications' },
            { pattern: /create|add|make|generate/, action: 'create and manage new content' },
            { pattern: /share|send|distribute/, action: 'share information with others' },
            { pattern: /filter|sort|organize/, action: 'filter and organize content effectively' },
            { pattern: /compare|evaluate|analyze/, action: 'compare and evaluate different options' },
            { pattern: /save|store|bookmark/, action: 'save and store important information' }
        ];
        
        for (const { pattern, action } of actionPatterns) {
            if (pattern.test(idea)) {
                return action;
            }
        }
        
        // Fallback based on product domain
        const domainActions = {
            'E-commerce': 'browse and purchase products easily',
            'SaaS': 'access and utilize platform features',
            'Healthcare': 'manage my health information',
            'Education': 'learn and track my progress',
            'FinTech': 'manage my financial activities',
            'Entertainment': 'discover and enjoy content',
            'Productivity': 'organize and complete my tasks',
            'Social Media': 'connect and share with others',
            'Travel': 'plan and book my trips',
            'Food & Delivery': 'order food conveniently'
        };
        
        return domainActions[formData.productDomain] || 'accomplish my goals efficiently';
    }
    
    extractUserBenefit(formData) {
        const idea = formData.ideaDescription.toLowerCase();
        
        // Benefit patterns
        const benefitPatterns = [
            { pattern: /save time|quickly|faster|efficient/, benefit: 'I can save time and be more efficient' },
            { pattern: /informed|update|notify|alert/, benefit: 'I stay informed about important changes' },
            { pattern: /convenient|easy|simple/, benefit: 'I can accomplish tasks more conveniently' },
            { pattern: /accurate|precise|correct/, benefit: 'I get accurate and reliable information' },
            { pattern: /secure|safe|protected/, benefit: 'my information remains secure and protected' },
            { pattern: /personalized|customized|tailored/, benefit: 'I receive personalized experiences' },
            { pattern: /organize|manage|control/, benefit: 'I can better organize and manage my activities' },
            { pattern: /discover|find|explore/, benefit: 'I can easily discover what I need' },
            { pattern: /collaborate|share|team/, benefit: 'I can collaborate effectively with others' },
            { pattern: /track|monitor|measure/, benefit: 'I can track my progress and performance' }
        ];
        
        for (const { pattern, benefit } of benefitPatterns) {
            if (pattern.test(idea)) {
                return benefit;
            }
        }
        
        // Fallback based on product domain
        const domainBenefits = {
            'E-commerce': 'I can make better purchasing decisions',
            'SaaS': 'I can improve my productivity and results',
            'Healthcare': 'I can maintain better health outcomes',
            'Education': 'I can achieve my learning objectives',
            'FinTech': 'I can make informed financial decisions',
            'Entertainment': 'I can enjoy personalized entertainment',
            'Productivity': 'I can accomplish more in less time',
            'Social Media': 'I can build meaningful connections',
            'Travel': 'I can have better travel experiences',
            'Food & Delivery': 'I can satisfy my dining preferences'
        };
        
        return domainBenefits[formData.productDomain] || 'I can achieve my desired outcomes';
    }
    
    determinePriority(formData) {
        if (formData.priorityLevel) {
            return formData.priorityLevel;
        }
        
        const idea = formData.ideaDescription.toLowerCase();
        
        for (const [priority, keywords] of Object.entries(this.priorityWeights)) {
            for (const keyword of keywords) {
                if (idea.includes(keyword)) {
                    return priority;
                }
            }
        }
        
        // Default priority based on domain
        const domainPriorities = {
            'Healthcare': 'High',
            'FinTech': 'High',
            'E-commerce': 'Medium',
            'Education': 'Medium',
            'Entertainment': 'Low'
        };
        
        return domainPriorities[formData.productDomain] || 'Medium';
    }
    
    generateTitle(formData) {
        const domain = formData.productDomain;
        const idea = formData.ideaDescription;
        
        // Extract key feature from idea
        const words = idea.split(' ').slice(0, 6);
        let title = words.join(' ');
        
        if (title.length > 50) {
            title = title.substring(0, 47) + '...';
        }
        
        return `${domain}: ${title}`;
    }
    
    generateAcceptanceCriteria(formData) {
        const domain = formData.productDomain;
        const baseCriteria = [
            'Given I am on the platform',
            'When I interact with the feature',
            'Then the system should respond appropriately',
            'And the user interface should be intuitive and accessible',
            'And the feature should work across different devices and browsers'
        ];
        
        // Domain-specific criteria
        const domainCriteria = {
            'E-commerce': [
                'And product information should be accurate and up-to-date',
                'And the checkout process should be secure',
                'And payment processing should be reliable'
            ],
            'Healthcare': [
                'And patient data should be handled securely',
                'And medical information should be accurate',
                'And HIPAA compliance should be maintained'
            ],
            'FinTech': [
                'And financial data should be encrypted and secure',
                'And transactions should be processed accurately',
                'And regulatory compliance should be maintained'
            ],
            'SaaS': [
                'And data should be synchronized across all user sessions',
                'And the feature should handle concurrent users',
                'And performance should meet acceptable standards'
            ]
        };\n        \n        const criteria = [...baseCriteria];\n        const additional = domainCriteria[domain];\n        if (additional) {\n            criteria.push(...additional);\n        }\n        \n        return criteria;\n    }\n    \n    generateDependencies(formData) {\n        const commonDependencies = [\n            'User authentication system must be implemented',\n            'Database schema updates may be required',\n            'Third-party API integrations need to be tested'\n        ];\n        \n        const domainDependencies = {\n            'E-commerce': [\n                'Payment gateway integration must be completed',\n                'Inventory management system must be updated',\n                'Product catalog structure needs to be finalized'\n            ],\n            'Healthcare': [\n                'HIPAA compliance review must be completed',\n                'Medical data validation rules need implementation',\n                'Healthcare provider integrations must be tested'\n            ],\n            'FinTech': [\n                'Financial institution APIs must be integrated',\n                'Regulatory compliance checks need implementation',\n                'Security audit must be completed'\n            ],\n            'SaaS': [\n                'Multi-tenant architecture must support the feature',\n                'Analytics tracking needs to be implemented',\n                'User permission system may need updates'\n            ]\n        };\n        \n        const dependencies = [...commonDependencies];\n        const additional = domainDependencies[formData.productDomain];\n        if (additional) {\n            dependencies.push(...additional.slice(0, 2));\n        }\n        \n        return dependencies;\n    }\n    \n    generateEpicContext(formData) {\n        const domain = formData.productDomain;\n        \n        const epicContexts = {\n            'E-commerce': 'This user story is part of the \"Enhanced Shopping Experience\" epic, which aims to improve customer satisfaction and increase conversion rates through better product discovery and purchasing flows.',\n            'Healthcare': 'This user story belongs to the \"Patient Care Optimization\" epic, focused on improving patient outcomes through better data management and care coordination.',\n            'FinTech': 'This user story is part of the \"Digital Financial Services\" epic, designed to provide comprehensive financial management tools for modern consumers.',\n            'Education': 'This user story contributes to the \"Personalized Learning Platform\" epic, aimed at improving educational outcomes through adaptive learning technologies.',\n            'SaaS': 'This user story is part of the \"Platform Enhancement\" epic, focused on improving user productivity and platform adoption.',\n            'Entertainment': 'This user story belongs to the \"Content Discovery\" epic, aimed at helping users find and enjoy relevant content more effectively.',\n            'Productivity': 'This user story contributes to the \"Workflow Optimization\" epic, designed to help users accomplish more with less effort.',\n            'Social Media': 'This user story is part of the \"Community Engagement\" epic, focused on building stronger connections between users.',\n            'Travel': 'This user story belongs to the \"Seamless Travel Experience\" epic, aimed at simplifying the travel planning and booking process.',\n            'Food & Delivery': 'This user story contributes to the \"Enhanced Dining Experience\" epic, focused on making food ordering more convenient and enjoyable.'\n        };\n        \n        return epicContexts[domain] || 'This user story is part of a larger initiative to improve overall user experience and platform capabilities.';\n    }\n    \n    displayUserStory(userStory) {\n        this.outputPlaceholder.style.display = 'none';\n        this.outputContent.style.display = 'block';\n        \n        let html = `\n            <div class=\"user-story-title\">${userStory.title}</div>\n            <div class=\"user-story-content\">${userStory.story}</div>\n            <div class=\"priority-level\">Priority: <span class=\"priority-${userStory.priority.toLowerCase()}\">${userStory.priority}</span></div>\n        `;\n        \n        if (userStory.acceptanceCriteria) {\n            html += `\n                <div class=\"acceptance-criteria\">\n                    <div class=\"section-title\">Acceptance Criteria:</div>\n                    <ul class=\"criteria-list\">\n                        ${userStory.acceptanceCriteria.map(criteria => `<li>${criteria}</li>`).join('')}\n                    </ul>\n                </div>\n            `;\n        }\n        \n        if (userStory.dependencies) {\n            html += `\n                <div class=\"dependencies\">\n                    <div class=\"section-title\">Dependencies & Blockers:</div>\n                    <ul class=\"dependencies-list\">\n                        ${userStory.dependencies.map(dep => `<li>${dep}</li>`).join('')}\n                    </ul>\n                </div>\n            `;\n        }\n        \n        if (userStory.epicContext) {\n            html += `\n                <div class=\"epic-context\">\n                    <div class=\"section-title\">Epic Context:</div>\n                    <div>${userStory.epicContext}</div>\n                </div>\n            `;\n        }\n        \n        this.userStoryOutput.innerHTML = html;\n        this.userStoryOutput.classList.add('fade-in');\n        \n        // Remove animation class after animation completes\n        setTimeout(() => {\n            this.userStoryOutput.classList.remove('fade-in');\n        }, 600);\n    }\n    \n    setLoadingState(loading) {\n        const btnText = this.generateBtn.querySelector('.btn-text');\n        const btnLoading = this.generateBtn.querySelector('.btn-loading');\n        \n        if (loading) {\n            btnText.style.display = 'none';\n            btnLoading.style.display = 'flex';\n            this.generateBtn.disabled = true;\n        } else {\n            btnText.style.display = 'inline';\n            btnLoading.style.display = 'none';\n            this.generateBtn.disabled = false;\n        }\n    }\n    \n    copyToClipboard() {\n        const text = this.userStoryOutput.textContent;\n        \n        if (navigator.clipboard) {\n            navigator.clipboard.writeText(text).then(() => {\n                this.showToast('User story copied to clipboard!');\n            }).catch(() => {\n                this.fallbackCopy(text);\n            });\n        } else {\n            this.fallbackCopy(text);\n        }\n    }\n    \n    fallbackCopy(text) {\n        const textarea = document.createElement('textarea');\n        textarea.value = text;\n        document.body.appendChild(textarea);\n        textarea.select();\n        try {\n            document.execCommand('copy');\n            this.showToast('User story copied to clipboard!');\n        } catch (err) {\n            this.showToast('Failed to copy. Please copy manually.', 'error');\n        }\n        document.body.removeChild(textarea);\n    }\n    \n    showToast(message, type = 'success') {\n        // Remove existing toast\n        const existingToast = document.querySelector('.toast');\n        if (existingToast) {\n            existingToast.remove();\n        }\n        \n        const toast = document.createElement('div');\n        toast.className = `toast ${type}`;\n        toast.textContent = message;\n        \n        document.body.appendChild(toast);\n        \n        // Show toast\n        setTimeout(() => {\n            toast.classList.add('show');\n        }, 100);\n        \n        // Hide toast\n        setTimeout(() => {\n            toast.classList.remove('show');\n            setTimeout(() => {\n                if (toast.parentNode) {\n                    toast.parentNode.removeChild(toast);\n                }\n            }, 300);\n        }, 3000);\n    }\n}\n\n// Initialize the application\ndocument.addEventListener('DOMContentLoaded', () => {\n    new UserStoryGenerator();\n});
