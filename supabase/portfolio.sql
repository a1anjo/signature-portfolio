begin;
create table public.portfolio (
 id int primary key check (id=1),
 revision int not null default 0,
 content jsonb not null default '{}'::jsonb,
 updated_at timestamptz not null default now()
);
insert into public.portfolio(id) values(1);
alter table public.portfolio enable row level security;
revoke all on public.portfolio from public, anon, authenticated;
grant select on public.portfolio to anon, authenticated;
create policy portfolio_read on public.portfolio for select to anon, authenticated using(true);

create function public.portfolio_owner() returns boolean language sql stable security definer
set search_path = '' as $$
 select exists(select 1 from auth.users where id=auth.uid()
 and lower(email)='alanjosephv29@gmail.com' and email_confirmed_at is not null
 and deleted_at is null and not is_anonymous);
$$;
revoke all on function public.portfolio_owner() from public,anon;
grant execute on function public.portfolio_owner() to authenticated;

create function public.publish_portfolio(doc jsonb, expected int) returns int
language plpgsql security definer set search_path='' as $$
declare saved int;
begin
 if not public.portfolio_owner() then raise exception 'Owner access required'; end if;
 if jsonb_typeof(doc) is distinct from 'object' or not (doc ?& array['hero','catalog','navigation','resume','sections','gallery','footer'])
 or octet_length(doc::text)>1500000 then raise exception 'Invalid portfolio'; end if;
 update public.portfolio set content=doc,revision=revision+1,updated_at=now()
 where id=1 and revision=expected returning revision into saved;
 if saved is null then raise exception 'Newer changes exist. Reload before publishing.'; end if;
 return saved;
end $$;
revoke all on function public.publish_portfolio(jsonb,int) from public,anon;
grant execute on function public.publish_portfolio(jsonb,int) to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('portfolio-media','portfolio-media',true,5242880,
 array['image/jpeg','image/png','image/webp','image/avif','application/pdf']);
create policy portfolio_upload on storage.objects for insert to authenticated
 with check (bucket_id='portfolio-media' and public.portfolio_owner());
commit;
