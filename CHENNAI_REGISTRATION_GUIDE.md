# PM SHRI participant registration

Updated 9 December 2026. Registration URL: https://www.edutripindia.com/chennai-registration.

New registrations accept only Vikarabad and Jogulamba Gadwal. The meals and dietary needs section has been removed, and the remaining sections are numbered 01–04. Meal timings, arrival/schedule changes, and institution-controlled menus are explained before submission.

The form and edge function no longer collect or require meal, beverage or dietary fields. New records store null in those legacy columns, rather than implying a preference or absence of allergies. Programme metadata remains PM SHRI Exposure Visit 2026; consent version is pmshri-2026-v6. The database retains historical district values for old records and separately restricts v6 records to the two current districts.

Before changing the database, all 55 existing records were copied and verified identical in registration_backups.pmshri_details_20261209. This private snapshot includes the old dietary data and references to the 110 existing private uploads (55 photographs and 55 masked Aadhaar documents). Original registrations and uploaded files were preserved; files were not duplicated. The backup schema is unavailable to public, anon and authenticated roles, and the backup table has RLS with no policies. No participant data was exported into the website repository. Source deletion cascades to the snapshot so existing deletion requests and scheduled retention also remove the backup record.

Supabase project vrmubjmgwlbypfwctwgq continues using public.chennai_registrations_2026 and the existing private upload buckets. RLS and service-role-only participant table permissions remain unchanged. Final trip dates shall be shared with the respective DEO office’s coordinating official. Set expires_at for each district to 30 days after confirmed trip completion. The authenticated retention worker continues deleting only explicitly expired records and their referenced files.

Validation: all 39 local registration and upload checks pass, including both current districts, rejection of prior districts, submissions without food fields, medical declarations, file validation and concurrent retry protection. Verified all 55 backup rows match the originals and all 110 private uploads remain in place.

Language support: opening the form first offers English, Telugu or Hindi. The full form, notes, instructions, consent, validation and upload status messages use the selected language. The language selector remains available and preserves entered values and selected files. The document language is updated for assistive technology. District, role and other option values submitted to the server remain canonical English values. Translations are bundled locally; participant details are not sent to any translation service. All 43 registration, upload and language checks pass.
