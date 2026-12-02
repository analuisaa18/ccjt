-- Casa de Cultura: migração da página Programação (múltiplas imagens, horários, ingressos e ordem).
-- Execute no Supabase SQL Editor ANTES de publicar a nova versão do site.
-- É seguro executar mais de uma vez. Eventos já cadastrados continuam funcionando.

alter table public.events add column if not exists subtitle text;
alter table public.events add column if not exists images jsonb not null default '[]'::jsonb;
alter table public.events add column if not exists start_time text;
alter table public.events add column if not exists end_time text;
alter table public.events add column if not exists ticket_info text;
alter table public.events add column if not exists ticket_url text;
alter table public.events add column if not exists display_order integer not null default 0;

-- As políticas de acesso (RLS) e o bucket "site-media" já existentes em admin-migration.sql
-- são reutilizados: visitantes veem apenas eventos publicados; administradores gerenciam tudo.
-- As imagens dos eventos e do banner são gravadas em site-media/programacao/.
