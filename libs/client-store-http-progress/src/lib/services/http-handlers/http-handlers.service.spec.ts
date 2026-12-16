import { HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { HttpTestingController } from '@angular/common/http/testing';
import { TestBed, type TestModuleMetadata, waitForAsync } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ApolloLink, CombinedGraphQLErrors, ServerParseError } from '@apollo/client/core';
import type { ErrorLink } from '@apollo/client/link/error';
import { flushHttpRequests, getTestBedConfig, newTestBedMetadata } from '@app/client-testing-unit';
import { AppTranslateModule } from '@app/client-translate';
import { HTTP_STATUS, type IWebClientAppEnvironment, type TToastType, WEB_CLIENT_APP_ENV } from '@app/client-util';
import { Store } from '@ngrx/store';
import { Apollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { type GraphQLError } from 'graphql';
import { Observable, of, throwError } from 'rxjs';
import { catchError, finalize, tap } from 'rxjs/operators';
import type { MockInstance } from 'vitest';

import { httpProgressAction } from '../../http-progress.actions';
import { AppHttpProgressStoreModule } from '../../http-progress.module';
import { AppToasterService } from '../toaster/toaster.service';
import { AppHttpHandlersService } from './http-handlers.service';

describe('AppHttpHandlersService', () => {
  const defaultDuration = 7000;
  const testBedMetadata: TestModuleMetadata = newTestBedMetadata({
    imports: [AppTranslateModule.forRoot(), AppHttpProgressStoreModule.forRoot()],
    providers: [
      {
        provide: AppToasterService,
        useValue: {
          showToaster(message: string, type: TToastType = 'primary', duration: number = defaultDuration): void {
            return void 0;
          },
          hideToaster() {
            return void 0;
          },
        },
      },
      Apollo,
      HttpLink,
    ],
  });
  const testBedConfig: TestModuleMetadata = getTestBedConfig(testBedMetadata);

  let service: AppHttpHandlersService;
  let serviceSpies: {
    checkErrorStatusAndRedirect: MockInstance;
    handleGqlError: MockInstance;
    handleError: MockInstance;
  };
  let apollo: Apollo;
  let httpTestingController: HttpTestingController;
  let toaster: AppToasterService;
  let env: IWebClientAppEnvironment;
  let store: Store;
  let storeDispatchSpy: MockInstance;
  let router: Router;
  let routerNavigateSpy: MockInstance;

  beforeEach(async () => {
    await TestBed.configureTestingModule(testBedConfig).compileComponents();
    service = TestBed.inject(AppHttpHandlersService);
    serviceSpies = {
      checkErrorStatusAndRedirect: vi.spyOn(service, 'checkErrorStatusAndRedirect'),
      handleGqlError: vi.spyOn(service, 'handleGqlError'),
      handleError: vi.spyOn(service, 'handleError'),
    };
    toaster = TestBed.inject(AppToasterService);
    httpTestingController = TestBed.inject(HttpTestingController);
    apollo = TestBed.inject(Apollo);
    env = TestBed.inject(WEB_CLIENT_APP_ENV);
    store = TestBed.inject(Store);
    storeDispatchSpy = vi.spyOn(store, 'dispatch');
    router = TestBed.inject(Router);
    routerNavigateSpy = vi.spyOn(router, 'navigate').mockImplementation(
      () =>
        new Promise<boolean>(resolve => {
          resolve(true);
        }),
    );
  });

  afterEach(() => {
    flushHttpRequests(httpTestingController, true);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
    expect(apollo).toBeDefined();
    expect(toaster).toBeDefined();
  });

  it('should have variables and methods defined', () => {
    expect(service.defaultHttpTimeout).toEqual(expect.any(Number));
    expect(service.getGraphQLHttpHeaders).toEqual(expect.any(Function));
    expect(service.getEndpoint).toEqual(expect.any(Function));
    expect(service.checkErrorStatusAndRedirect).toEqual(expect.any(Function));
    expect(service.handleError).toEqual(expect.any(Function));
    expect(service.handleGqlError).toEqual(expect.any(Function));
    expect(service.pipeHttpResponse).toEqual(expect.any(Function));
    expect(service.pipeGqlResponse).toEqual(expect.any(Function));
    expect(service.tapError).toEqual(expect.any(Function));
    expect(service.createGqlLink).toEqual(expect.any(Function));
  });

  it('getGraphQLHttpHeaders should return new http headers with authorization header set', () => {
    const userToken = 'test';
    const newHeadersObj: {
      [name: string]: string | string[];
    } = {
      Authorization: `Token ${userToken}`,
    };
    const newHeaders: HttpHeaders = new HttpHeaders(newHeadersObj);
    const headers = service.getGraphQLHttpHeaders(userToken);
    expect(headers.get('Authorization')).toEqual(newHeaders.get('Authorization'));
  });

  it('getEndpoint should return an API endpoint', () => {
    expect(service.getEndpoint('test')).toEqual(`${env.api}/test`);
    expect(service.getEndpoint('/test')).toEqual(`${env.api}/test`);
  });

  describe('pipeGqlResponse', () => {
    it('pipeGraphQlResponse should check error for 401 status', waitForAsync(() => {
      const observable$ = of({ networkError: { status: HTTP_STATUS.BAD_REQUEST } }) as Observable<never>;
      void service
        .pipeGqlResponse(observable$)
        .pipe(
          tap({
            error: err => {
              expect(serviceSpies.checkErrorStatusAndRedirect).toHaveBeenCalledWith(HTTP_STATUS.UNAUTHORIZED);
              expect(serviceSpies.handleGqlError).not.toHaveBeenCalledWith(err);
            },
          }),
        )
        .subscribe();
    }));

    it('pipeGqlResponse should pipe observables that throw errors correctly', waitForAsync(() => {
      const error = new Error('');
      const observable$ = throwError(() => error);
      void service
        .pipeGqlResponse(observable$)
        .pipe(
          tap({
            error: err => {
              expect(serviceSpies.checkErrorStatusAndRedirect).toHaveBeenCalledWith(HTTP_STATUS.UNAUTHORIZED);
              expect(serviceSpies.handleGqlError).toHaveBeenCalledWith(err);
            },
          }),
        )
        .subscribe();
    }));
  });

  describe('gqlErrorLinkHandler', () => {
    let showToasterSpy: MockInstance;

    beforeEach(() => {
      showToasterSpy = vi.spyOn(toaster, 'showToaster');
    });

    it('should process errors as expected: no errors', () => {
      const errorRes: ErrorLink.ErrorHandlerOptions['error'] = {
        message: 'error',
        name: 'name',
      };

      service.gqlErrorLinkHandler(errorRes);

      expect(showToasterSpy).toHaveBeenCalledWith('[Unknown error]: error', 'error');
    });

    it('should process errors as expected: graphQLErrors', () => {
      const testErrorNoCode = {
        message: 'gql error 1',
      } as GraphQLError;
      const extensions: GraphQLError['extensions'] = { code: '400' };
      const testError = {
        message: 'gql error 2',
        extensions,
      } as GraphQLError;
      const errorRes = new CombinedGraphQLErrors({ errors: [testErrorNoCode, testError] });

      service.gqlErrorLinkHandler(errorRes);

      const expectedMessage = `[GraphQL error ${testErrorNoCode.extensions?.['code']}]: ${testErrorNoCode.message}[GraphQL error ${testError.extensions['code']}]: ${testError.message}`;
      expect(showToasterSpy).toHaveBeenCalledWith(expectedMessage, 'error');
    });

    it('should process errors as expected: networkError', () => {
      const networkError = new ServerParseError(new Error('Response not successful'), {
        bodyText: 'Unauthorized',
        response: new Response(null, { status: HTTP_STATUS.UNAUTHORIZED, statusText: 'Response not successful' }),
      });
      expect(ServerParseError.is(networkError)).toBeTruthy();

      service.gqlErrorLinkHandler(networkError);

      expect(showToasterSpy).toHaveBeenCalledWith(`[Network error ${networkError.statusCode}]: ${networkError.message}`, 'error');
    });
  });

  it('checkErrorStatusAndRedirect should reset user if error status is 401', () => {
    const showToasterSpy = vi.spyOn(toaster, 'showToaster');
    service.checkErrorStatusAndRedirect(HTTP_STATUS.BAD_REQUEST);
    expect(routerNavigateSpy).not.toHaveBeenCalled();
    expect(showToasterSpy).not.toHaveBeenCalledWith(expect.any(String), 'error');
    service.checkErrorStatusAndRedirect(HTTP_STATUS.UNAUTHORIZED);
    expect(routerNavigateSpy).toHaveBeenCalled();
    expect(showToasterSpy).toHaveBeenCalledWith(expect.any(String), 'error');
  });

  describe('handleError', () => {
    it('should handle errors properly #1', waitForAsync(() => {
      const errRes = new HttpErrorResponse({
        status: 400,
        statusText: 'error status text',
      });
      void service
        .handleError(errRes)
        .pipe(
          catchError((error: Error) => {
            expect(error).toEqual(new Error(service.getErrorMessage(errRes)));
            return of(null);
          }),
        )
        .subscribe();
    }));

    it('should handle errors properly #2', waitForAsync(() => {
      const errRes = new HttpErrorResponse({});
      void service
        .handleError(errRes)
        .pipe(
          catchError((error: Error) => {
            expect(error).toEqual(new Error(service.getErrorMessage(errRes)));
            return of(null);
          }),
        )
        .subscribe();
    }));
  });

  it('createGqlLink should return the newtork link observable', waitForAsync(() => {
    const getEndpointSpy = vi.spyOn(service, 'getEndpoint');
    const gqlUriFunctionSpy = vi.spyOn(service, 'gqlUriFunction');
    const link = service.createGqlLink('testToken');
    expect(link instanceof ApolloLink).toBeTruthy();
    expect(getEndpointSpy).toHaveBeenCalledTimes(1);
    expect(gqlUriFunctionSpy).toHaveBeenCalledTimes(1);
  }));

  it('gqlUriFunction should return expected URI function', () => {
    const uri = 'https://test';
    const uriFn = service.gqlUriFunction(uri);
    const operation = {
      operationName: 'test',
    } as ApolloLink.Operation;
    if (typeof uriFn === 'string') {
      expect(typeof uriFn === 'string').toBeFalsy();
    }
    if (typeof uriFn === 'undefined') {
      expect(typeof uriFn === 'undefined').toBeFalsy();
    }
    if (typeof uriFn !== 'string' && typeof uriFn !== 'undefined') {
      const result = uriFn(operation);
      expect(result).toEqual(`${uri}?operation=${operation.operationName}`);
    }
  });

  describe('getErrorMessage', () => {
    it('should process an error as expected if the message property is present', () => {
      const error = { message: 'test' } as HttpErrorResponse;
      expect(service.getErrorMessage(error)).toEqual(error.message);
    });

    it('should process an error as expected if the error property is present', () => {
      const error = { error: 'test' } as HttpErrorResponse;
      expect(service.getErrorMessage(error)).toEqual(error.error);
    });

    it('should process an error as expected if the status property is present', () => {
      const error = { status: 400, message: 'test' } as HttpErrorResponse;
      expect(service.getErrorMessage(error)).toEqual(`${error.status} - ${error.message}`);
    });

    it('should process an error as expected if non of the expected properties are present', () => {
      const error = {} as HttpErrorResponse;
      expect(service.getErrorMessage(error)).toEqual('Server error');
    });
  });

  describe('handleGqlError', () => {
    it('should return an Observable', () => {
      expect(service['handleGqlError']('err')).toEqual(expect.any(Observable));
    });
  });

  describe('pipeHttpResponse', () => {
    it('should pipe observables that return data correctly', waitForAsync(() => {
      const observable = of({ data: {} });
      void service
        .pipeHttpResponse(observable)
        .pipe(
          tap(() => {
            expect(serviceSpies.handleError).not.toHaveBeenCalled();
            expect(storeDispatchSpy).toHaveBeenCalledWith(httpProgressAction.start({ payload: { mainView: true } }));
          }),
          finalize(() => {
            expect(storeDispatchSpy).toHaveBeenCalledWith(httpProgressAction.stop({ payload: { mainView: true } }));
          }),
        )
        .subscribe();
    }));

    it('should pipe observables that throw errors correctly', waitForAsync(() => {
      const error = new Error('');
      const observable = throwError(() => error);
      void service
        .pipeHttpResponse(observable)
        .pipe(
          tap(() => {
            expect(serviceSpies.handleError).toHaveBeenCalledWith(error, true);
            expect(storeDispatchSpy).toHaveBeenCalledWith(httpProgressAction.start({ payload: { mainView: true } }));
          }),
        )
        .subscribe();
    }));
  });
});
