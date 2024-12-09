import { Button } from '../../ui/button';
import { Field } from '../../ui/field';
import { Checkbox } from '../../ui/checkbox';
import { Heading, Input, Stack } from '@chakra-ui/react';
import { useForm } from 'react-hook-form';

export default function Register()
{
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = handleSubmit((data) => console.log(data));

  return (
    <form>
      <Stack gap="4" align="flex-start" maxWidth="sm">
        <Heading size="5xl">Rejestracja</Heading>

        <Field label="Login:" invalid={!!errors.login} errorText={errors.login?.message}>
          <Input {...register('login', { required: 'Login jest wymagany' })} variant="outline" />
        </Field>

        <Field label="E-mail:" invalid={!!errors.email} errorText={errors.email?.message}>
          <Input {...register('email', { required: 'E-mail jest wymagany' })} variant="outline" type="email" />
        </Field>

        <Field label="Hasło:" invalid={!!errors.password} errorText={errors.password?.message}>
          <Input {...register('password', { required: 'Hasło jest wymagane' })} variant="outline" type="password" />
        </Field>

        <Field label="Powtórz hasło:" invalid={!!errors.passwordRepeat} errorText={errors.passwordRepeat?.message}>
          <Input
            {...register('passwordRepeat', { required: 'Hasło jest wymagane' })}
            variant="outline"
            type="password"
          />
        </Field>

        <Field label="Imię:" invalid={!!errors.firstName} errorText={errors.firstName?.message}>
          <Input {...register('firstName', { required: 'Imię jest wymagane' })} variant="outline" type="text" />
        </Field>

        <Field label="Nazwisko:" invalid={!!errors.lastName} errorText={errors.lastName?.message}>
          <Input {...register('lastName', { required: 'Nazwisko jest wymagane' })} variant="outline" type="text" />
        </Field>

        <Heading size="xl">Adres dostawy:</Heading>
        <Field label="Ulica:" invalid={!!errors.street} errorText={errors.street?.message}>
          <Input {...register('street', { required: 'Ulica jest wymagana' })} variant="outline" type="text" />
        </Field>

        <Field label="Numer budynku:" invalid={!!errors.building} errorText={errors.building?.message}>
          <Input {...register('building', { required: 'Nr budynku jest wymagany' })} variant="outline" type="text" />
        </Field>

        <Field label="Numer lokalu:">
          <Input {...register('apartment')} variant="outline" type="text" />
        </Field>

        <Field label="Kod pocztowy:" invalid={!!errors.postcode} errorText={errors.postcode?.message}>
          <Input {...register('postcode', { required: 'Kod pocztowy jest wymagany' })} variant="outline" type="text" />
        </Field>

        <Field label="Miasto:" invalid={!!errors.city} errorText={errors.city?.message}>
          <Input {...register('city', { required: 'Miasto jest wymagane' })} variant="outline" type="text" />
        </Field>

        <Field label="Akceptuję regulamin:" invalid={!!errors.regulations} errorText={errors.regulations?.message}>
          <Checkbox
            {...register('regulations', { required: 'Akceptacja regulaminu jest wymagana' })}
            variant="outline"
          />
        </Field>

        <Button type="submit" onClick={onSubmit}>
          Zarejestruj się!
        </Button>
      </Stack>
    </form>
  );
}
