# Firebase integration plan (not deployed)
Create a dedicated Firebase project, enable Email/Password Authentication, Firestore and Storage if needed. Assign admin custom claims using trusted Admin SDK only; never embed service-account credentials in the site.
Deploy and test the rule drafts against the intended data model before production. Public documents must contain only approved public fields. Drafts are admin-only; never store private captures under published paths.
The current static admin uses localStorage only. No live Firebase SDK, authentication, publishing or synchronization has been enabled. Next integration requires project web config and administrator account setup.
