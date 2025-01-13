import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Heading, Input, Stack } from '@chakra-ui/react';
import { Button } from '@components/ui/button';
import { Field } from '@components/ui/field';
import { Checkbox } from '@components/ui/checkbox';
import { createUserWithEmail } from '@db/users';

export default function Register()
{
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = handleSubmit(async data => await createUserWithEmail(data, navigate));

  return (
    <form>
      <Stack gap="4" align="flex-start" maxWidth="sm">
        <Heading size="5xl">Rejestracja</Heading>

        <Field label="Login:" invalid={!!errors.login} errorText={errors.login?.message}>
          <Input {...register('login', { required: 'Login jest wymagany' })} variant="outline" borderColor="black" />
        </Field>

        <Field label="E-mail:" invalid={!!errors.email} errorText={errors.email?.message}>
          <Input
            {...register('email', { required: 'E-mail jest wymagany' })}
            variant="outline"
            type="email"
            borderColor="black"
          />
        </Field>

        <Field label="Hasło:" invalid={!!errors.password} errorText={errors.password?.message}>
          <Input
            {...register('password', { required: 'Hasło jest wymagane' })}
            variant="outline"
            type="password"
            borderColor="black"
          />
        </Field>

        <Field label="Powtórz hasło:" invalid={!!errors.passwordRepeat} errorText={errors.passwordRepeat?.message}>
          <Input
            {...register('passwordRepeat', { required: 'Hasło jest wymagane' })}
            variant="outline"
            type="password"
            borderColor="black"
          />
        </Field>

        <Field label="Imię:" invalid={!!errors.firstName} errorText={errors.firstName?.message}>
          <Input
            {...register('firstName', { required: 'Imię jest wymagane' })}
            variant="outline"
            type="text"
            borderColor="black"
          />
        </Field>

        <Field label="Nazwisko:" invalid={!!errors.lastName} errorText={errors.lastName?.message}>
          <Input
            {...register('lastName', { required: 'Nazwisko jest wymagane' })}
            variant="outline"
            type="text"
            borderColor="black"
          />
        </Field>

        <Heading size="xl">Adres dostawy:</Heading>
        <Field label="Ulica:" invalid={!!errors.street} errorText={errors.street?.message}>
          <Input
            {...register('street', { required: 'Ulica jest wymagana' })}
            variant="outline"
            type="text"
            borderColor="black"
          />
        </Field>

        <Field label="Numer budynku:" invalid={!!errors.building} errorText={errors.buildingNo?.message}>
          <Input
            {...register('buildingNo', { required: 'Nr budynku jest wymagany' })}
            variant="outline"
            type="text"
            borderColor="black"
          />
        </Field>

        <Field label="Numer lokalu:">
          <Input {...register('apartmentNo')} variant="outline" type="text" borderColor="black" />
        </Field>

        <Field label="Kod pocztowy:" invalid={!!errors.postcode} errorText={errors.postcode?.message}>
          <Input
            {...register('postcode', { required: 'Kod pocztowy jest wymagany' })}
            variant="outline"
            type="text"
            borderColor="black"
          />
        </Field>

        <Field label="Miasto:" invalid={!!errors.city} errorText={errors.city?.message}>
          <Input
            {...register('city', { required: 'Miasto jest wymagane' })}
            variant="outline"
            type="text"
            borderColor="black"
          />
        </Field>

        <Field label="Akceptuję regulamin:" invalid={!!errors.regulations} errorText={errors.regulations?.message}>
          <Checkbox
            {...register('regulations', { required: 'Akceptacja regulaminu jest wymagana' })}
            variant="outline"
            _hover={{ cursor: 'pointer' }}
          />
        </Field>

        <Button
          onClick={onSubmit}
          color="white"
          backgroundColor="gray.600"
          size="lg"
          variant="outline"
          padding="10px"
          marginTop="3"
          _hover={{ backgroundColor: 'gray.500' }}
        >
          Zarejestruj się!
        </Button>
      </Stack>
    </form>
  );
}
