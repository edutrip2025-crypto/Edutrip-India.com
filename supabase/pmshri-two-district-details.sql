-- Applied through Supabase migration pmshri_details_backup_and_two_district_form.
create schema if not exists registration_backups;
revoke all on schema registration_backups from public, anon, authenticated;
lock table public.chennai_registrations_2026 in share row exclusive mode;
create table registration_backups.pmshri_details_20261209 as select * from public.chennai_registrations_2026;
alter table registration_backups.pmshri_details_20261209 add primary key (id);
alter table registration_backups.pmshri_details_20261209 add foreign key (id) references public.chennai_registrations_2026(id) on delete cascade;
alter table registration_backups.pmshri_details_20261209 enable row level security;
revoke all on registration_backups.pmshri_details_20261209 from public,anon,authenticated,service_role;
comment on table registration_backups.pmshri_details_20261209 is 'Pre-change snapshot of participant details, including old dietary data and private upload paths. Originals and uploads remain intact. Source deletion cascades to this snapshot to honour deletion requests and scheduled retention.';
do $$ begin
if exists (select 1 from public.chennai_registrations_2026 r left join registration_backups.pmshri_details_20261209 b using(id) where b.id is null or to_jsonb(r) <> to_jsonb(b)) then raise exception 'Backup verification failed'; end if;
end $$;
alter table public.chennai_registrations_2026 alter column meal drop not null, alter column beverage drop not null, alter column food_restrictions drop not null;
alter table public.chennai_registrations_2026 drop constraint chennai_registrations_2026_district_check;
alter table public.chennai_registrations_2026 add constraint chennai_registrations_2026_district_check check (district in ('Wanaparthy','Vikarabad','Nagarkurnool','Narayanpet','Kamareddy','Nizamabad','Jogulamba Gadwal'));
alter table public.chennai_registrations_2026 add constraint pmshri_v6_district_check check (consent_version <> 'pmshri-2026-v6' or district in ('Vikarabad','Jogulamba Gadwal'));
alter table public.chennai_registrations_2026 alter column consent_version set default 'pmshri-2026-v6';
