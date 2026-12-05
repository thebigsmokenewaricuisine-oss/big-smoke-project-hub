drop policy "Admins can view menu photos" on storage.objects;
create policy "Anyone can view menu photos" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'menu-photos');