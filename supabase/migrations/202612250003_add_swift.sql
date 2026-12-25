insert into public.vehicles(id,name,category,status,sort_order)
values('swift-car-01','Maruti Suzuki Swift','Car','available',6) on conflict(id) do nothing;
insert into public.model_rates(model,weekday_rate,weekend_rate)
values('Maruti Suzuki Swift',null,null) on conflict(model) do nothing;
